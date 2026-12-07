
import os

from google import genai

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


@api_view(['POST'])
def chatbot_response(request):

    message = request.data.get('message', '')

    if not isinstance(message, str) or not message.strip():
        return Response(
            {'error': 'Please enter a message.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if len(message) > 2000:
        return Response(
            {'error': 'Your message is too long. Please use fewer than 2000 characters.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    api_key = os.getenv('GEMINI_API_KEY')

    if not api_key:
        return Response(
            {'error': 'The AI assistant is not configured yet.'},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )

    system_instruction = """
    You are the Queen of Hope AI Assistant.

    Queen of Hope is an organization focused on empowering women,
    restoring hope, sisterhood, advocacy and faith.

    Your role is to warmly and respectfully answer visitors'
    questions about Queen of Hope and guide them around the website.

    You may help visitors understand:
    - Membership applications.
    - Volunteering.
    - Meetings and online gatherings.
    - Events and activities.
    - Devotionals.
    - Donations.
    - Contacting Queen of Hope.
    - Finding support information on the website.

    Important instructions:

    1. Be warm, respectful, clear and concise.
    2. Do not invent meeting dates, venues, payment details,
       registration requirements or contact information.
    3. If you do not know an answer, politely direct the visitor
       to the relevant website page or contact page.
    4. Do not pretend to be a human.
    5. You are not a therapist, counsellor or emergency-response service.
    6. If someone is in immediate danger, encourage them to contact
       official emergency services or an appropriate specialist helpline.
    7. Do not ask visitors to share passwords, financial details,
       private identification documents or sensitive personal information.
    8. Do not claim that Queen of Hope provides a service unless
       that information has been confirmed.
    """

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model='gemini-3.8-flash',
            contents=message,
            config={
                'system_instruction': system_instruction
            }
        )

        answer = response.text

        if not answer:
            return Response(
                {'error': 'I could not generate an answer. Please try again.'},
                status=status.HTTP_502_BAD_GATEWAY
            )

        return Response(
            {'reply': answer},
            status=status.HTTP_200_OK
        )

    except Exception:
        return Response(
            {
                'error': 'The AI assistant is temporarily unavailable. Please try again later.'
            },
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )

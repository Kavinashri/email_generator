'use server';

import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateEmail(formData: FormData) {
    const senderName = formData.get('senderName') as string;
    const senderEmail = formData.get('senderEmail') as string;
    const senderPosition = formData.get('senderPosition') as string || 'Team Member';
    const senderCompany = formData.get('senderCompany') as string || '';
    const recipientName = formData.get('recipientName') as string;
    const recipientEmail = formData.get('recipientEmail') as string;
    const recipientCompany = formData.get('recipientCompany') as string;
    const emailType = formData.get('emailType') as string;
    const subject = formData.get('subject') as string || 'Collaboration Opportunity';
    const rawMessage = formData.get('rawMessage') as string;

    const typePrompt = {
        'Professional Outreach': 'formal, respectful, impressive to CEOs',
        'Sales Pitch': 'direct, benefit-focused, persuasive',
        'Collaboration Request': 'partnership-oriented, win-win tone',
        'Follow-Up Update': 'polite reminder, status update',
        'Greeting / Thank You': 'warm, friendly, appreciative'
    }[emailType] || 'professional';

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: `Write a short (120-180 words), professional email from ${senderName} (${senderPosition} at ${senderCompany}) to ${recipientName} at ${recipientCompany}.

Style: ${typePrompt}
Subject: Improve "${subject}" to be professional
Body: Use the user's raw message "${rawMessage}" as core content — polish grammar, make it natural, impressive
Structure: Greeting → Introduction → Core message with benefits → Polite CTA → Sign-off
Keep it short, sweet, human — no fluff
Sign-off: Best regards, ${senderName}, ${senderPosition}, ${senderCompany}, ${senderEmail}`
                },
                {
                    role: 'user',
                    content: 'Generate the full email including subject.',
                },
            ],
            temperature: 0.6,
        });

        const email = completion.choices[0].message.content || 'Error';

        return { success: true, email };
    } catch (error) {
        return { success: false, message: 'AI error' };
    }
}

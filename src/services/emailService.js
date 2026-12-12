import emailjs from '@emailjs/browser';

const EMAILJS_CONFIG = {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_94lts7c',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ez8a9w8',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'GxV7X1DyL8v7kzJDy',
};

/**
 * Send a contact form inquiry via EmailJS.
 */
export async function sendContactEmail({ form, recipientName }) {
    const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;

    return emailjs.send(
        serviceId,
        templateId,
        {
            name: form.name,
            email: form.email,
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
            to_name: recipientName,
            reply_to: form.email,
        },
        { publicKey }
    );
}

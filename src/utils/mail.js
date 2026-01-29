import Mailgen from "mailgen";
import nodemailer from "nodemailer"

const sendEmail = async(options) => {

    const mailGenerator = new Mailgen ({
        theme: "default",
        product: {
            name: "Pro Camp",
            link: "https://procamp.com"
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)
    const emailHtml = mailGenerator.generate(options.mailgenContent)

    const transporter = nodemailer.createTransport({

        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }

    })

    const mail = {
        from: "mail.procamp@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHtml
    }

    try {
        await transporter.sendMail(mail);
    } catch (error) {
        console.error("Error: ", error)
    }
};

const emailVerificationMailgenContent = (username , verificationUrl) => {
     return {
        body: {
        name: username,
        intro: 'Welcome to ProCamp! We\'re very excited to have you on board.',
        action: {
            instructions: 'To verify your email, please click here:',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'Confirm your account',
                link: verificationUrl
            }
        },
        outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }
     }
}

const forgotPasswordMailgenContent = (username , passwordResetUrl) => {
     return {
        body: {
        name: username,
        intro: 'Welcome to Procamp! We\'re very excited to have you back',
        action: {
            instructions: 'To reset your password, please click here:',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'Reset your password',
                link: passwordResetUrl
            }
        },
        outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }
     }
}

export {
    emailVerificationMailgenContent,
    forgotPasswordMailgenContent,
    sendEmail
}
import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "farlanfadillah29@gmail.com",
        pass: "ovnf owxc ppue gjie",
    },
});

export async function verify() {
    try {
        await transport.verify();
    } catch (error) {
        throw error;
    }
}

/**
 *
 * @param {String} target
 * @param {String} subject
 * @param {String} html
 */
export async function send(target, subject, messages) {
    try {
        await transport.sendMail({
            to: target,
            subject: subject,
            html: messages,
        });
    } catch (error) {
        throw error;
    }
}

import nodemailer from 'nodemailer';

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT),
      auth: {
        user: process.env.MAIL_ADDRESS,
        pass: process.env.MAIL_PASSWORD,
      },
    });
  }

  sendEmail(targetEmail, { applicantName, applicantEmail, jobTitle, appliedAt }) {
    const formattedDate = new Date(appliedAt).toLocaleString('id-ID', {
      dateStyle: 'full',
      timeStyle: 'short',
    });

    const message = {
      from: '"OpenJob Notification" <noreply@openjob.com>',
      to: targetEmail,
      subject: `Lamaran Baru untuk Posisi ${jobTitle}`,
      text: `Halo,\n\nAda lamaran baru masuk untuk lowongan "${jobTitle}" dengan detail berikut:\n- Nama Pelamar: ${applicantName}\n- Email Pelamar: ${applicantEmail}\n- Tanggal Lamaran: ${formattedDate}\n\nSilakan tinjau melalui dashboard OpenJob.`,
      html: `
        <h3>Lamaran Baru Masuk - ${jobTitle}</h3>
        <p>Halo, terdapat pelamar baru dengan detail sebagai berikut:</p>
        <ul>
          <li><strong>Nama Pelamar:</strong> ${applicantName}</li>
          <li><strong>Email Pelamar:</strong> ${applicantEmail}</li>
          <li><strong>Tanggal Lamaran:</strong> ${formattedDate}</li>
        </ul>
      `,
    };

    return this._transporter.sendMail(message);
  }
}

export default MailSender;
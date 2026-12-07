class Listener {
  constructor(applicationsService, mailSender) {
    this._applicationsService = applicationsService;
    this._mailSender = mailSender;

    this.listen = this.listen.bind(this);
  }

  async listen(message) {
    try {
      const { application_id: applicationId } = JSON.parse(message.content.toString());
      const detail = await this._applicationsService.getApplicationDetail(applicationId);

      const targetEmail = detail.owner_email || detail.applicant_email;

      await this._mailSender.sendEmail(targetEmail, {
        applicantName: detail.applicant_name,
        applicantEmail: detail.applicant_email,
        jobTitle: detail.job_title,
        appliedAt: detail.applied_at,
      });

      console.log(`Email notifikasi terkirim ke ${targetEmail} untuk lamaran ${applicationId}`);
    } catch (error) {
      console.error('Gagal memproses pesan antrean:', error);
    }
  }
}

export default Listener;
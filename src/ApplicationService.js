import pg from 'pg';

const { Pool } = pg;

class ApplicationsService {
  constructor() {
    this._pool = new Pool();
  }

  async getApplicationDetail(applicationId) {
    const query = {
      text: `
        SELECT
          applications.id,
          applications.created_at AS applied_at,
          applicant.name AS applicant_name,
          applicant.email AS applicant_email,
          jobs.title AS job_title,
          owner.email AS owner_email
        FROM applications
        JOIN users AS applicant ON applications.user_id = applicant.id
        JOIN jobs ON applications.job_id = jobs.id
        JOIN companies ON jobs.company_id = companies.id
        LEFT JOIN users AS owner ON companies.owner_id = owner.id
        WHERE applications.id = $1
      `,
      values: [applicationId],
    };

    const result = await this._pool.query(query);
    if (!result.rows.length) {
      throw new Error(`Application dengan id ${applicationId} tidak ditemukan`);
    }

    return result.rows[0];
  }
}

export default ApplicationsService;
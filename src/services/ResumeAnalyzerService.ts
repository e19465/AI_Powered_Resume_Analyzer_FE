import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

type ResumeAnalysisRequest = {
  title: string;
  job_description: string;
  resumes: File[]; // or FileList if you're using input.files directly
};

/**
 * Service class handling resume analysis operations
 * @class ResumeAnalyzerService
 */
class ResumeAnalyzerService {
  /**
   * Analyzes resumes against a job description
   * @param {ResumeAnalysisRequest} data - Object containing title, job description and resume files
   * @param {string} data.title - Title of the analysis
   * @param {string} data.job_description - Job description to analyze resumes against
   * @param {File[]} data.resumes - Array of resume files to analyze
   * @returns {Promise<any>} Response data containing analysis results
   * @throws {Error} If analysis request fails
   */
  async analyzeResume(data: ResumeAnalysisRequest) {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("job_description", data.job_description);
      data.resumes.forEach((file) => {
        formData.append("resumes", file);
      });
      const response = await axiosInstance.post(
        "/resume-analyzer/analyze-resume/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Retrieves all analysis group results for the user
   * @returns {Promise<any>} Response data containing group analysis results
   * @throws {Error} If fetching group results fails
   */
  async getAnalyzerGroupResults() {
    try {
      const response = await axiosInstance.get(
        "/resume-analyzer/group-results/"
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Deletes a specific analysis group by its ID
   * @param {string} analysisGroupId - UUID of the analysis group to delete
   * @returns {Promise<any>} Response data from delete operation
   * @throws {Error} If deletion request fails
   */
  async deleteAnalyzerGroupByGroupId(analysisGroupId: string) {
    try {
      const response = await axiosInstance.delete(
        `/resume-analyzer/delete-analysis-group/${analysisGroupId}/`
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Deletes all analysis results for the user
   * @returns {Promise<any>} Response data from delete operation
   * @throws {Error} If deletion request fails
   */
  async deleteAllAnalyzerResults() {
    try {
      const response = await axiosInstance.delete(
        "/resume-analyzer/delete-all-analysis-results/"
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Deletes a specific analysis result by its ID
   * @param {number} analysisId - number type ID of the analysis to delete
   * @returns {Promise<any>} Response data from delete operation
   * @throws {Error} If deletion request fails
   */
  async deleteAnalysisById(analysisId: number) {
    try {
      const response = await axiosInstance.delete(
        `/resume-analyzer/delete-analysis-result/${analysisId}/`
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Retrieves a single analysis result by its ID
   * @param {number} analysisId - number type ID of the analysis to retrieve
   * @returns {Promise<any>} Response data containing the analysis result
   * @throws {Error} If fetching analysis fails
   */
  async getSingleAnalysisResult(analysisId: string) {
    try {
      console.log("analysisId inside service", analysisId);
      const response = await axiosInstance.get(
        `/resume-analyzer/get-analysis/${analysisId}/`
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Retrieves recent resume analysis results
   * @returns {Promise<any>} Response data containing recent resume analysis results
   * @throws {Error} If fetching recent results fails
   */
  async getRecentResumeAnalysResults() {
    try {
      const limit = 5;
      const response = await axiosInstance.get(
        `/resume-analyzer/recent-resume-analyses/?limit=${limit}`
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }
}

const resumeAnalyzerService = new ResumeAnalyzerService();
export default resumeAnalyzerService;

import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class handling resume analysis operations
 * @class ResumeAnalyzerService
 */
class ResumeAnalyzerService {
  /**
   * Analyzes a resume text
   * @param {string} resume - Resume text content to analyze
   * @returns {Promise<any>} Response data containing analysis results
   * @throws {Error} If analysis request fails
   */
  async analyzeResume(resume: string) {
    try {
      const response = await axiosInstance.post("/analyzer/analyze-resume/", {
        resume,
      });
      return response.data;
    } catch (err) {
      console.error("Error in analyzeResume: ", err);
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
      const response = await axiosInstance.get("/analyzer/group-results/");
      return response.data;
    } catch (err) {
      console.error("Error in getAnalyzerGroupResults: ", err);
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
        `/analyzer/delete-analysis-group/${analysisGroupId}/`
      );
      return response.data;
    } catch (err) {
      console.error("Error in deleteAnalyzerGroup: ", err);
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
        "/analyzer/delete-all-analysis-results/"
      );
      return response.data;
    } catch (err) {
      console.error("Error in deleteAllAnalyzerGroupResults: ", err);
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
        `/analyzer/delete-analysis-result/${analysisId}/`
      );
      return response.data;
    } catch (err) {
      console.error("Error in deleteAnalysisById: ", err);
      throw err;
    }
  }

  /**
   * Retrieves a single analysis result by its ID
   * @param {number} analysisId - number type ID of the analysis to retrieve
   * @returns {Promise<any>} Response data containing the analysis result
   * @throws {Error} If fetching analysis fails
   */
  async getSingleAnalysisResult(analysisId: number) {
    try {
      const response = await axiosInstance.get(
        `/analyzer/get-analysis/${analysisId}/`
      );
      return response.data;
    } catch (err) {
      console.error("Error in getSingleAnalysisResult: ", err);
      throw err;
    }
  }
}

const resumeAnalyzerService = new ResumeAnalyzerService();
export default resumeAnalyzerService;

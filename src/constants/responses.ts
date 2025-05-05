export const analyzerPageResponse = {
  success: true,
  message: "Analysis results processed successfully",
  data: {
    title: "Internship Selection",
    analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
    results: [
      {
        score: 1.0,
        strengths: [
          "Project management and leadership experience in marketing roles",
          "Strong educational background in business management",
          "Effective communication and organizational skills",
        ],
        improvements: [
          "Tailor the resume to highlight technical skills relevant to software engineering (e.g., programming languages, software development methodologies, tools).",
          "Remove marketing-specific content (e.g., campaign management, brand consistency) and replace with software engineering projects or technical achievements.",
          "Add certifications, coursework, or self-taught skills in computer science, algorithms, or software development.",
          "Fix formatting inconsistencies (e.g., repeated contact info, unclear work experience timelines).",
          "Include quantifiable achievements (e.g., software projects, code contributions, problem-solving examples).",
        ],
        resume_id: 71,
        original_filename: "Blue Simple Professional CV Resume.pdf",
        file_url:
          "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
      },
      {
        score: 7.5,
        strengths: [
          "Relevant full-stack development experience with technologies like Django, React, Express.js, MongoDB, and AWS.",
          "Hands-on project contributions showcasing both frontend and backend skills (APIs, security with JWT, cloud integration).",
          "Demonstrated teamwork through collaborative projects and leadership in hardware-software integration (e.g., Pera Ride).",
          "Strong academic background with a 3.45 GPA in Computer Engineering.",
          "Exposure to coding competitions (e.g., ACES), highlighting problem-solving abilities.",
        ],
        improvements: [
          "Clarify education timeline (e.g., correct dates for university vs. school).",
          "Improve formatting consistency (e.g., fix inconsistent spacing, standardize case usage).",
          "Add quantifiable achievements in projects (e.g., performance metrics, user impact).",
          "Simplify non-technical sections (e.g., reduce focus on football/societies).",
          "Specify programming languages and tools under 'Technical Skills' instead of broad terms.",
          "Ensure GitHub profile is accessible and includes relevant project repositories.",
          "Remove references section unless explicitly requested by employer.",
          "Fix spacing errors (e.g., 'M a r c h 2 0 2 4') for readability.",
        ],
        resume_id: 72,
        original_filename: "Blue and White Clean and Professional Resume.pdf",
        file_url:
          "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
      },
    ],
    best_match: 72,
  },
};

export const groupedResultsResponse = {
  success: true,
  message: "Grouped results fetched successfully",
  data: [
    {
      title: "Internship Selection",
      analysis_uuid: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
      resume_count: 2,
      avg_score: 4.25,
      date: "2025-04-27T13:14:08.411169Z",
    },
    {
      title: "Candidate Selection",
      analysis_uuid: "65ba4b05-d564-430e-8c0f-faae147d2ba7",
      resume_count: 1,
      avg_score: 6.5,
      date: "2025-04-27T10:00:55.169370Z",
    },
  ],
};

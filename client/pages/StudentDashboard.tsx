import { Link } from "react-router-dom";
import { BarChart3, TrendingUp, Award, Target, BookOpen, Calendar } from "lucide-react";
import { useState } from "react";

interface SubjectScore {
  name: string;
  score: number;
  target: number;
  trend: "up" | "down" | "stable";
  lastAssessment: string;
}

interface StudentData {
  name: string;
  studentId: string;
  overall: number;
  target: number;
  subjects: SubjectScore[];
  recentAssignments: {
    name: string;
    score: number;
    date: string;
    subject: string;
  }[];
}

const mockStudentData: StudentData = {
  name: "Alex Thompson",
  studentId: "ST2024001",
  overall: 85,
  target: 90,
  subjects: [
    {
      name: "Mathematics",
      score: 88,
      target: 92,
      trend: "up",
      lastAssessment: "2024-01-15",
    },
    {
      name: "English",
      score: 82,
      target: 88,
      trend: "stable",
      lastAssessment: "2024-01-14",
    },
    {
      name: "Science",
      score: 86,
      target: 90,
      trend: "up",
      lastAssessment: "2024-01-15",
    },
    {
      name: "History",
      score: 84,
      target: 88,
      trend: "down",
      lastAssessment: "2024-01-13",
    },
  ],
  recentAssignments: [
    {
      name: "Algebraic Equations Quiz",
      score: 92,
      date: "2024-01-15",
      subject: "Mathematics",
    },
    {
      name: "Shakespeare Essay",
      score: 78,
      date: "2024-01-14",
      subject: "English",
    },
    {
      name: "Photosynthesis Lab Report",
      score: 88,
      date: "2024-01-13",
      subject: "Science",
    },
    {
      name: "World War II Analysis",
      score: 85,
      date: "2024-01-12",
      subject: "History",
    },
  ],
};

const getScoreColor = (score: number, target?: number) => {
  if (target && score >= target) return "text-green-600";
  if (score >= 85) return "text-green-600";
  if (score >= 75) return "text-blue-600";
  if (score >= 65) return "text-orange-600";
  return "text-red-600";
};

const getProgressColor = (score: number) => {
  if (score >= 90) return "bg-green-500";
  if (score >= 80) return "bg-blue-500";
  if (score >= 70) return "bg-orange-500";
  return "bg-red-500";
};

export default function StudentDashboard() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectScore | null>(
    mockStudentData.subjects[0]
  );

  const progress = Math.round(
    ((mockStudentData.overall - 0) / (mockStudentData.target - 0)) * 100
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">LearnMetrics</span>
          </Link>
          <div className="text-sm text-slate-600">Student Dashboard</div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome back, {mockStudentData.name}!
          </h1>
          <p className="text-slate-600 mt-2">ID: {mockStudentData.studentId}</p>
        </div>

        {/* Main Performance Card */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left - Current Performance */}
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Overall Performance</h2>

              <div className="flex items-center gap-8 mb-8">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      strokeDasharray={`${(progress / 100) * 339.29} 339.29`}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-4xl font-bold text-slate-900">
                      {mockStudentData.overall}%
                    </div>
                    <div className="text-xs text-slate-600 mt-1">Current</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-slate-600 font-medium">Target Performance</div>
                    <div className={`text-3xl font-bold mt-1 ${getScoreColor(mockStudentData.overall, mockStudentData.target)}`}>
                      {mockStudentData.target}%
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 font-medium">Gap to Target</div>
                    <div className={`text-3xl font-bold mt-1 ${
                      mockStudentData.target - mockStudentData.overall > 0
                        ? "text-orange-600"
                        : "text-green-600"
                    }`}>
                      {Math.abs(mockStudentData.target - mockStudentData.overall)}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Target Progress Bar */}
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Progress to Target</span>
                  <span className="text-sm font-semibold text-blue-600">{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Right - Quick Stats */}
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Performance Summary</h2>

              <div className="space-y-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm text-green-800 font-medium">Strengths</div>
                      <div className="text-2xl font-bold text-green-700 mt-1">
                        {mockStudentData.subjects.filter((s) => s.score >= 85).length}
                      </div>
                      <p className="text-xs text-green-700 mt-2">
                        {mockStudentData.subjects
                          .filter((s) => s.score >= 85)
                          .map((s) => s.name)
                          .join(", ")}
                      </p>
                    </div>
                    <Award className="w-8 h-8 text-green-600" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm text-orange-800 font-medium">
                        Areas for Improvement
                      </div>
                      <div className="text-2xl font-bold text-orange-700 mt-1">
                        {mockStudentData.subjects.filter((s) => s.score < 80).length}
                      </div>
                      <p className="text-xs text-orange-700 mt-2">
                        {mockStudentData.subjects
                          .filter((s) => s.score < 80)
                          .map((s) => s.name)
                          .join(", ")}
                      </p>
                    </div>
                    <Target className="w-8 h-8 text-orange-600" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm text-blue-800 font-medium">Upward Trends</div>
                      <div className="text-2xl font-bold text-blue-700 mt-1">
                        {mockStudentData.subjects.filter((s) => s.trend === "up").length}
                      </div>
                      <p className="text-xs text-blue-700 mt-2">
                        Keep up the momentum!
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subjects and Recent Assignments */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Subject List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Subjects</h2>
              </div>
              <div className="divide-y divide-slate-200">
                {mockStudentData.subjects.map((subject, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSubject(subject)}
                    className={`w-full text-left p-4 transition ${
                      selectedSubject?.name === subject.name
                        ? "bg-blue-50 border-l-4 border-blue-500"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-slate-900">{subject.name}</span>
                      <span
                        className={`text-lg font-bold ${getScoreColor(
                          subject.score,
                          subject.target
                        )}`}
                      >
                        {subject.score}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${getProgressColor(subject.score)}`}
                        style={{ width: `${subject.score}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-slate-500 mt-2">
                      Target: {subject.target}%
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Subject Detail */}
          <div className="lg:col-span-2">
            {selectedSubject && (
              <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  {selectedSubject.name}
                </h2>

                {/* Score Comparison */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                    <div className="text-sm text-blue-800 font-medium">Your Score</div>
                    <div
                      className={`text-4xl font-bold mt-2 ${getScoreColor(selectedSubject.score)}`}
                    >
                      {selectedSubject.score}%
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4">
                    <div className="text-sm text-slate-700 font-medium">Your Target</div>
                    <div className="text-4xl font-bold mt-2 text-slate-900">
                      {selectedSubject.target}%
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-700">Progress to Target</span>
                    <span className="text-sm font-semibold text-blue-600">
                      {Math.round(
                        ((selectedSubject.score - 0) / (selectedSubject.target - 0)) * 100
                      )}
                      %
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full ${getProgressColor(selectedSubject.score)}`}
                      style={{
                        width: `${Math.min(
                          ((selectedSubject.score - 0) / (selectedSubject.target - 0)) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>

                {/* Details */}
                <div className="grid md:grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                  <div>
                    <div className="text-sm text-slate-600 font-medium">Recent Trend</div>
                    <div className="flex items-center gap-2 mt-2">
                      {selectedSubject.trend === "up" && (
                        <>
                          <div className="w-4 h-4 text-green-500">
                            <svg
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" />
                            </svg>
                          </div>
                          <span className="text-green-600 font-semibold">Improving</span>
                        </>
                      )}
                      {selectedSubject.trend === "down" && (
                        <>
                          <div className="w-4 h-4 text-red-500">
                            <svg
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h5a1 1 0 000-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3zM15 8a1 1 0 10-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L15 13.586V8z" />
                            </svg>
                          </div>
                          <span className="text-red-600 font-semibold">Declining</span>
                        </>
                      )}
                      {selectedSubject.trend === "stable" && (
                        <>
                          <div className="w-4 h-4 text-slate-400">
                            <svg
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
                            </svg>
                          </div>
                          <span className="text-slate-600 font-semibold">Stable</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 font-medium">Last Assessment</div>
                    <div className="flex items-center gap-2 mt-2 text-slate-900 font-semibold">
                      <Calendar className="w-4 h-4" />
                      {selectedSubject.lastAssessment}
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-3">Suggestions to Improve</h3>
                  <ul className="space-y-2 text-slate-700">
                    {selectedSubject.score < selectedSubject.target && (
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold">•</span>
                        <span>
                          You need {selectedSubject.target - selectedSubject.score}% more to reach
                          your target. Focus on recent weak areas!
                        </span>
                      </li>
                    )}
                    {selectedSubject.trend === "down" && (
                      <li className="flex gap-2">
                        <span className="text-orange-500 font-bold">•</span>
                        <span>
                          Your performance is declining. Ask your teacher for extra help or tutoring
                        </span>
                      </li>
                    )}
                    {selectedSubject.score >= 85 && (
                      <li className="flex gap-2">
                        <span className="text-green-500 font-bold">•</span>
                        <span>
                          Great job! Keep maintaining this excellent performance
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="mt-8 bg-white rounded-xl shadow-md border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Assignments</h2>
          <div className="space-y-3">
            {mockStudentData.recentAssignments.map((assignment, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                <div className="flex-1">
                  <div className="font-medium text-slate-900">{assignment.name}</div>
                  <div className="text-sm text-slate-600">
                    {assignment.subject} • {assignment.date}
                  </div>
                </div>
                <span
                  className={`text-lg font-bold ${getScoreColor(
                    assignment.score
                  )}`}
                >
                  {assignment.score}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

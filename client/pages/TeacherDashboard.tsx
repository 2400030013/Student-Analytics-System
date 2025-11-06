import { Link } from "react-router-dom";
import { BarChart3, ArrowUpRight, ArrowDownRight, TrendingUp, AlertCircle, Award, BookOpen } from "lucide-react";
import { useState } from "react";

interface Student {
  id: string;
  name: string;
  average: number;
  trend: "up" | "down" | "stable";
  subjects: {
    name: string;
    score: number;
    status: "excellent" | "good" | "needs-improvement";
  }[];
  lastUpdated: string;
}

const mockStudents: Student[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    average: 92,
    trend: "up",
    subjects: [
      { name: "Mathematics", score: 95, status: "excellent" },
      { name: "English", score: 88, status: "good" },
      { name: "Science", score: 91, status: "excellent" },
      { name: "History", score: 90, status: "excellent" },
    ],
    lastUpdated: "2024-01-15",
  },
  {
    id: "2",
    name: "Michael Chen",
    average: 78,
    trend: "down",
    subjects: [
      { name: "Mathematics", score: 72, status: "needs-improvement" },
      { name: "English", score: 82, status: "good" },
      { name: "Science", score: 76, status: "needs-improvement" },
      { name: "History", score: 82, status: "good" },
    ],
    lastUpdated: "2024-01-14",
  },
  {
    id: "3",
    name: "Emma Williams",
    average: 85,
    trend: "up",
    subjects: [
      { name: "Mathematics", score: 88, status: "good" },
      { name: "English", score: 86, status: "good" },
      { name: "Science", score: 84, status: "good" },
      { name: "History", score: 80, status: "good" },
    ],
    lastUpdated: "2024-01-15",
  },
  {
    id: "4",
    name: "David Rodriguez",
    average: 70,
    trend: "stable",
    subjects: [
      { name: "Mathematics", score: 65, status: "needs-improvement" },
      { name: "English", score: 75, status: "good" },
      { name: "Science", score: 68, status: "needs-improvement" },
      { name: "History", score: 72, status: "good" },
    ],
    lastUpdated: "2024-01-13",
  },
  {
    id: "5",
    name: "Jessica Martinez",
    average: 89,
    trend: "up",
    subjects: [
      { name: "Mathematics", score: 92, status: "excellent" },
      { name: "English", score: 87, status: "good" },
      { name: "Science", score: 89, status: "excellent" },
      { name: "History", score: 88, status: "good" },
    ],
    lastUpdated: "2024-01-15",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "excellent":
      return "bg-green-100 text-green-800";
    case "good":
      return "bg-blue-100 text-blue-800";
    case "needs-improvement":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-slate-100 text-slate-800";
  }
};

const getScoreColor = (score: number) => {
  if (score >= 90) return "text-green-600";
  if (score >= 80) return "text-blue-600";
  if (score >= 70) return "text-orange-600";
  return "text-red-600";
};

export default function TeacherDashboard() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [filter, setFilter] = useState<"all" | "excellent" | "needs-improvement">("all");

  const filteredStudents = mockStudents.filter((student) => {
    if (filter === "all") return true;
    if (filter === "excellent") return student.average >= 90;
    if (filter === "needs-improvement") return student.average < 75;
    return true;
  });

  const excellentCount = mockStudents.filter((s) => s.average >= 90).length;
  const needsImprovementCount = mockStudents.filter((s) => s.average < 75).length;
  const classAverage =
    mockStudents.reduce((sum, s) => sum + s.average, 0) / mockStudents.length;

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
          <div className="text-sm text-slate-600">Teacher Dashboard</div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Class Performance</h1>
          <p className="text-slate-600 mt-2">Monitor and analyze your students' academic progress</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-600 font-medium">Total Students</div>
                <div className="text-3xl font-bold text-slate-900 mt-2">{mockStudents.length}</div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-600 font-medium">Class Average</div>
                <div className={`text-3xl font-bold mt-2 ${getScoreColor(classAverage)}`}>
                  {classAverage.toFixed(1)}%
                </div>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-600 font-medium">Excellent</div>
                <div className="text-3xl font-bold text-green-600 mt-2">{excellentCount}</div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-600 font-medium">Needs Support</div>
                <div className="text-3xl font-bold text-orange-600 mt-2">{needsImprovementCount}</div>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === "all"
                ? "bg-blue-500 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            All Students
          </button>
          <button
            onClick={() => setFilter("excellent")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === "excellent"
                ? "bg-green-500 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            Excellent (90+)
          </button>
          <button
            onClick={() => setFilter("needs-improvement")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === "needs-improvement"
                ? "bg-orange-500 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            Needs Support (&lt;75)
          </button>
        </div>

        {/* Students List and Detail View */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Students List */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Students</h2>
            </div>
            <div className="divide-y divide-slate-200 max-h-[600px] overflow-y-auto">
              {filteredStudents.map((student) => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className={`w-full text-left p-4 transition ${
                    selectedStudent?.id === student.id
                      ? "bg-blue-50 border-l-4 border-blue-500"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-medium text-slate-900">{student.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-lg font-bold ${getScoreColor(student.average)}`}>
                          {student.average}%
                        </span>
                        {student.trend === "up" && (
                          <ArrowUpRight className="w-4 h-4 text-green-500" />
                        )}
                        {student.trend === "down" && (
                          <ArrowDownRight className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Student Detail */}
          <div className="lg:col-span-2">
            {selectedStudent ? (
              <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">{selectedStudent.name}</h2>
                  <p className="text-slate-600 text-sm mt-1">
                    Last updated: {selectedStudent.lastUpdated}
                  </p>
                </div>

                {/* Overall Score */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 mb-6">
                  <div className="text-center">
                    <div className="text-sm text-slate-600 font-medium">Overall Average</div>
                    <div className={`text-5xl font-bold mt-3 ${getScoreColor(selectedStudent.average)}`}>
                      {selectedStudent.average}%
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-3">
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          selectedStudent.average >= 90
                            ? "bg-green-100 text-green-800"
                            : selectedStudent.average >= 80
                              ? "bg-blue-100 text-blue-800"
                              : selectedStudent.average >= 70
                                ? "bg-orange-100 text-orange-800"
                                : "bg-red-100 text-red-800"
                        }`}
                      >
                        {selectedStudent.average >= 90
                          ? "Excellent Performance"
                          : selectedStudent.average >= 80
                            ? "Good Performance"
                            : selectedStudent.average >= 70
                              ? "Satisfactory"
                              : "Needs Improvement"}
                      </div>
                      {selectedStudent.trend === "up" && (
                        <div className="flex items-center gap-1 text-green-600 font-medium">
                          <ArrowUpRight className="w-4 h-4" />
                          Improving
                        </div>
                      )}
                      {selectedStudent.trend === "down" && (
                        <div className="flex items-center gap-1 text-red-600 font-medium">
                          <ArrowDownRight className="w-4 h-4" />
                          Declining
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subject Scores */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Subject Performance</h3>
                  <div className="space-y-3">
                    {selectedStudent.subjects.map((subject, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium text-slate-700">{subject.name}</span>
                            <span className={`font-bold text-lg ${getScoreColor(subject.score)}`}>
                              {subject.score}%
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                subject.score >= 90
                                  ? "bg-green-500"
                                  : subject.score >= 80
                                    ? "bg-blue-500"
                                    : subject.score >= 70
                                      ? "bg-orange-500"
                                      : "bg-red-500"
                              }`}
                              style={{ width: `${subject.score}%` }}
                            ></div>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(
                            subject.status
                          )}`}
                        >
                          {subject.status === "excellent"
                            ? "Excellent"
                            : subject.status === "good"
                              ? "Good"
                              : "Improve"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Recommendations</h3>
                  <ul className="space-y-2 text-slate-700">
                    {selectedStudent.average < 75 && (
                      <li className="flex gap-2">
                        <span className="text-orange-500 font-bold">•</span>
                        <span>
                          Focus on {selectedStudent.subjects
                            .filter((s) => s.score < 75)
                            .map((s) => s.name)
                            .join(" and ")} to improve overall performance
                        </span>
                      </li>
                    )}
                    {selectedStudent.subjects.some((s) => s.status === "needs-improvement") && (
                      <li className="flex gap-2">
                        <span className="text-orange-500 font-bold">•</span>
                        <span>
                          Schedule extra tutoring sessions for areas needing support
                        </span>
                      </li>
                    )}
                    {selectedStudent.trend === "down" && (
                      <li className="flex gap-2">
                        <span className="text-orange-500 font-bold">•</span>
                        <span>
                          Student's performance is declining - consider one-on-one check-in
                        </span>
                      </li>
                    )}
                    {selectedStudent.average >= 90 && (
                      <li className="flex gap-2">
                        <span className="text-green-500 font-bold">•</span>
                        <span>
                          Excellent work! Consider advanced coursework or peer mentoring roles
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md border border-slate-200 p-12 flex items-center justify-center min-h-96">
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-600 font-medium">
                    Select a student to view detailed performance metrics and recommendations
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

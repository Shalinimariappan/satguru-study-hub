
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

type AcademicYear = "2024-2025" | "2025-2026";
type ContentType = "All" | "Notes" | "QuestionPaper";

interface NoteItem {
  subject: string;
  resources: number;
  type: "QuestionPaper";
  year: AcademicYear;
}

const notesData: NoteItem[] = [
  // 2024-2025
  { subject: "6th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2024-2025" },
  { subject: "7th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2024-2025" },
  { subject: "8th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2024-2025" },
  { subject: "9th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2024-2025" },
  { subject: "10th-Std-Question-Papers", resources: 40, type: "QuestionPaper", year: "2024-2025" },
  { subject: "11th-Std-Science-Question-Papers", resources: 50, type: "QuestionPaper", year: "2024-2025" },
  { subject: "11th-Std-Commerce-Question-Papers", resources: 50, type: "QuestionPaper", year: "2024-2025" },
  { subject: "12th-Std-Commerce-Question-Papers", resources: 50, type: "QuestionPaper", year: "2024-2025" },
  { subject: "12th-Std-Science-Question-Papers", resources: 50, type: "QuestionPaper", year: "2024-2025" },

  // 2025-2026
  { subject: "6th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2025-2026" },
  { subject: "7th-Std-Question-Papers", resources: 29, type: "QuestionPaper", year: "2025-2026" },
  { subject: "8th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2025-2026" },
  { subject: "9th-Std-Question-Papers", resources: 30, type: "QuestionPaper", year: "2025-2026" },
  { subject: "10th-Std-Question-Papers", resources: 21, type: "QuestionPaper", year: "2025-2026" },
  { subject: "11th-Std-Science-Question-Papers", resources: 42, type: "QuestionPaper", year: "2025-2026" },
  { subject: "11th-Std-Commerce-Question-Papers", resources: 42, type: "QuestionPaper", year: "2025-2026" },
  { subject: "12th-Std-Commerce-Question-Papers", resources: 56, type: "QuestionPaper", year: "2025-2026" },
  { subject: "12th-Std-Science-Question-Papers", resources: 56, type: "QuestionPaper", year: "2025-2026" },
];

export default function Notes() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const getValidYear = (): AcademicYear => {
    const year = searchParams.get("year");

    return year === "2024-2025" || year === "2025-2026"
      ? year
      : "2025-2026";
  };

  const [filter, setFilter] = useState<ContentType>("All");
  const [academicYear, setAcademicYear] =
    useState<AcademicYear>(getValidYear);

  // Keep state synchronized with browser navigation.
  useEffect(() => {
    setAcademicYear(getValidYear());
  }, [searchParams]);

  const handleYearChange = (year: AcademicYear) => {
    setAcademicYear(year);
    setSearchParams({ year });
  };

  const handleClick = (subject: string) => {
    navigate(`/notes/${subject}?year=${academicYear}`);
  };

  const filteredData = notesData.filter((note) => {
    const matchesYear = note.year === academicYear;
    const matchesType =
      filter === "All" || note.type === filter;

    return matchesYear && matchesType;
  });

  const getHeadingText = () => {
    if (filter === "Notes") return "Notes";

    if (filter === "QuestionPaper") {
      return `Government Question Papers ${academicYear}`;
    }

    return `Government Question Papers ${academicYear} and Notes`;
  };

  return (
    <div>
      {/* Banner Section */}
      <div className="relative py-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/assets/banner.jpg')",
          }}
        />

        <div
          className="absolute inset-0 bg-satguru"
          style={{ opacity: 0.65 }}
        />

        <div className="relative container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">
            Notes
          </h1>

          <p className="text-xl max-w-2xl mx-auto">
            Unlock your true potential with Satguru Study Centre’s
            trusted guidance.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 sm:p-10 md:p-16">

        {/* Filters */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-6">

          {/* Content Type */}
          <div className="flex items-center gap-2">
            <label className="font-medium text-[#0B2C4D]">
              Select Notes:
            </label>

            <select
              className="border border-gray-300 px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-purple-400"
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value as ContentType)
              }
            >
              <option value="All">All</option>
              <option value="Notes">Notes Only</option>
              <option value="QuestionPaper">
                Question Papers
              </option>
            </select>
          </div>

          {/* Academic Year */}
          <div className="flex items-center gap-2">
            <label className="font-medium text-[#0B2C4D]">
              Academic Year:
            </label>

            <select
              className="border border-gray-300 px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-purple-400"
              value={academicYear}
              onChange={(e) =>
                handleYearChange(e.target.value as AcademicYear)
              }
            >
              <option value="2024-2025">2024-2025</option>
              <option value="2025-2026">2025-2026</option>
            </select>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-[#0B2C4D]">
          <span>🎓</span>
          <span>{getHeadingText()}</span>
        </h2>

        {/* Notes Grid */}
        {filteredData.length === 0 ? (
          <p className="text-gray-500">
            No resources available for this selection.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredData.map((note) => (
              <button
                type="button"
                key={`${note.year}-${note.subject}`}
                onClick={() => handleClick(note.subject)}
                className="text-left flex justify-between items-center border border-gray-100 shadow-md rounded-lg p-4 hover:shadow-lg hover:border-purple-200 transition cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#0B2C4D] font-semibold text-md">
                    <span>📘</span>

                    <span>
                      {note.subject.replace(/-/g, " ")}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-1">
                    {note.resources > 0
                      ? `${note.resources} Resources`
                      : "Resources will be added soon"}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import React from "react";
import { useSelector } from "react-redux";

function Sidebar({ isOpen }) {
  const role = useSelector((state) => state.auth.user.role);

  return (
    <aside
      className={`fixed top-0 left-0 z-40 w-64 h-screen pt-14 transition-transform ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } bg-white border-r border-gray-200 md:translate-x-0 dark:bg-gray-800 dark:border-gray-700`}
      aria-label="Sidebar"
    >
      <div className="overflow-y-auto py-5 px-3 h-full bg-white dark:bg-gray-800">
        <div className="space-y-4">
          {/* Role-based Important Notes */}
          <div className="mt-8">
            <div className="flex items-center p-2 text-base font-medium text-gray-900 rounded-lg dark:text-white group">
              <svg
                className="flex-shrink-0 w-6 h-6 text-cyan-500 dark:text-cyan-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="ml-3 font-semibold">Important Notes:</span>
            </div>
            <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-cyan-500 dark:border-cyan-400">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                <p className="mb-2">
                  <span className="font-medium text-cyan-600 dark:text-cyan-400">Instruction:</span> Ensure the prompt is unique and
                  clearly defines the task. Avoid using large language models
                  (LLMs) for generating responses. Responses should be
                  well-structured and free from grammar issues.
                </p>

                <p className="mb-2">
                  <span className="font-medium text-cyan-600 dark:text-cyan-400">Prompt:</span> Ensure the prompt is set in a real-life context
                  scenario. For the time being, you are required to write in the
                  following domains:
                </p>
                <ul className="list-disc ml-6 mt-2 text-gray-700 dark:text-gray-300 space-y-1">
                  <li>Sports</li>
                  <li>Tourism</li>
                  <li>Games</li>
                  <li>Health</li>
                  <li>Finance</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Role-specific elements */}
          {role === "reviewer" && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-sm text-blue-800 dark:text-blue-300">
                <div className="font-medium mb-1">Reviewer Guidelines:</div>
                <p>
                  Rate submissions based on clarity, uniqueness, and technical accuracy. 
                  Provide constructive feedback that helps contributors improve.
                </p>
              </div>
            </div>
          )}

          {role === "tasker" && (
            <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
              <div className="text-sm text-emerald-800 dark:text-emerald-300">
                <div className="font-medium mb-1">Tasker Guidelines:</div>
                <p>
                  Create unique, engaging tasks that are clearly described. 
                  Ensure your task descriptions provide sufficient context.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
"use client";

import { useState } from "react";
import { SmsRecord } from "@/app/types";

interface SmsFormProps {
  data: SmsRecord[];
  onSend: (config: { senderId: string; smsgwId: string }) => Promise<void>;
  loading: boolean;
}

export default function SmsForm({ data, onSend, loading }: SmsFormProps) {
  const [senderId, setSenderId] = useState("135511");
  const [smsgwId, setSmsgwId] = useState("1000718");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!senderId.trim()) {
      setError("SMS илгээгчийн дугаар оруулна уу");
      return;
    }

    if (!smsgwId.trim()) {
      setError("SMSGW ID оруулна уу");
      return;
    }

    try {
      await onSend({ senderId, smsgwId });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа");
    }
  };

  const sentCount = data.filter((r) => r.status === "sent").length;
  const failedCount = data.filter((r) => r.status === "failed").length;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        SMS илгээх тохиргоо
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              SMS илгээгчийн дугаар (src)
            </label>
            <input
              type="text"
              value={senderId}
              onChange={(e) => setSenderId(e.target.value)}
              placeholder="135511"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              SMSGW ID
            </label>
            <input
              type="text"
              value={smsgwId}
              onChange={(e) => setSmsgwId(e.target.value)}
              placeholder="1000718"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            Нийт: <span className="font-bold">{data.length}</span> | Илгээсэн:{" "}
            <span className="font-bold text-green-600">{sentCount}</span> |
            Амжилтгүй:{" "}
            <span className="font-bold text-red-600">{failedCount}</span>
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || data.length === 0}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              SMS илгээж байна...
            </span>
          ) : (
            `${data.length} SMS илгээх`
          )}
        </button>
      </form>
    </div>
  );
}

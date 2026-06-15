"use client";

import { SmsRecord } from "@/app/types";

interface SmsPreviewProps {
  data: SmsRecord[];
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "sent":
      return (
        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
          ✓ Илгээсэн
        </span>
      );
    case "failed":
      return (
        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
          ✗ Амжилтгүй
        </span>
      );
    default:
      return (
        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
          ⏳ Хүлээж байна
        </span>
      );
  }
};

export default function SmsPreview({ data }: SmsPreviewProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Илгээх өгөгдлийн урьдчилсан харуулалт
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-200">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                №
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Утасны дугаар
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Зурвас
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Статус
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  Excel файл сонгоно уу
                </td>
              </tr>
            ) : (
              data.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 text-sm text-gray-700">{idx + 1}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                    {item.phoneNumber}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 max-w-xs truncate">
                    {item.message}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {getStatusBadge(item.status)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {data.length > 0 && (
        <div className="mt-4 text-sm text-gray-600">
          Нийт: <span className="font-bold">{data.length}</span> SMS
        </div>
      )}
    </div>
  );
}

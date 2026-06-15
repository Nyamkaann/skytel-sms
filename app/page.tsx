"use client";

import { useState } from "react";
import { SmsRecord, ParseExcelResponse } from "@/app/types";
import SmsForm from "@/app/components/SmsForm";
import SmsPreview from "@/app/components/SmsPreview";

interface Column {
  index: number;
  header: string;
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [smsData, setSmsData] = useState<SmsRecord[]>([]);
  const [phoneColumnIdx, setPhoneColumnIdx] = useState<number>(0);
  const [messageColumnIdx, setMessageColumnIdx] = useState<number>(1);
  const [columns, setColumns] = useState<Column[]>([]);
  const [fileLoaded, setFileLoaded] = useState(false);
  const [sendingInProgress, setSendingInProgress] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      setFileLoaded(false);
      setSmsData([]);
      setColumns([]);
    }
  };

  const handleParseFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Excel файл сонгоно уу");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/parse", {
        method: "POST",
        body: formData,
      });

      const data: ParseExcelResponse = await response.json();

      if (!response.ok) {
        setError(data.error || "Файл унших алдаа");
        return;
      }

      setColumns(
        data.headers.map((header, idx) => ({
          index: idx,
          header: header || `Column ${idx + 1}`,
        })),
      );
      setPhoneColumnIdx(0);
      setMessageColumnIdx(1);
      setFileLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Файл унших алдаа");
    } finally {
      setLoading(false);
    }
  };

  const handleMapColumns = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("phoneColumnIdx", phoneColumnIdx.toString());
      formData.append("messageColumnIdx", messageColumnIdx.toString());

      fetch("/api/parse", {
        method: "POST",
        body: formData,
      })
        .then((response) => response.json())
        .then((data: ParseExcelResponse) => {
          if (data.rows) {
            const records: SmsRecord[] = data.rows.map((row) => ({
              phoneNumber: row[phoneColumnIdx]?.trim() || "",
              message: row[messageColumnIdx]?.trim() || "",
              status: "pending",
            }));

            // Filter out empty records
            const validRecords = records.filter(
              (r) => r.phoneNumber && r.message,
            );

            setSmsData(validRecords);
            if (validRecords.length === 0) {
              setError("Сонгосон баганад өгөгдөл олдсонгүй");
            }
          }
        })
        .finally(() => setLoading(false));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа");
      setLoading(false);
    }
  };

  const handleSendSms = async (config: {
    senderId: string;
    smsgwId: string;
  }) => {
    setSendingInProgress(true);

    try {
      const updatedData = [...smsData];
      let successCount = 0;
      let failedCount = 0;

      for (let i = 0; i < updatedData.length; i++) {
        const record = updatedData[i];
        if (record.status !== "pending") continue;

        try {
          const response = await fetch("/api/send-sms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              phoneNumber: record.phoneNumber,
              message: record.message,
              senderId: config.senderId,
              smsgwId: config.smsgwId,
            }),
          });

          const result = await response.json();

          if (result.success) {
            updatedData[i].status = "sent";
            updatedData[i].response = result.response;
            successCount++;
          } else {
            updatedData[i].status = "failed";
            updatedData[i].response = result.error || result.message;
            failedCount++;
          }
        } catch (err) {
          updatedData[i].status = "failed";
          updatedData[i].response =
            err instanceof Error ? err.message : "Алдаа гарлаа";
          failedCount++;
        }

        setSmsData([...updatedData]);
        // Add a small delay between requests to avoid overwhelming the server
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      if (failedCount === 0) {
        setError(null);
      }
    } finally {
      setSendingInProgress(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Skytel SMS</h1>
          <p className="text-lg text-gray-600">
            Маркетинг ажилтнуудад зориулсан Bulk SMS илгээх систем
          </p>
          <button
            onClick={() => (window.location.href = "/api/download-template")}
            className="mt-4 inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Excel Загвар Татаж Авах
          </button>
        </div>

        {/* File Upload Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <form onSubmit={handleParseFile} className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition">
              <label className="cursor-pointer">
                <div className="space-y-2">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-14-2v12m0-12l4 4m-4-4l-4 4"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="flex text-sm text-gray-600 justify-center">
                    <span className="font-medium text-blue-600 hover:text-blue-500">
                      Файл сонгоно уу
                    </span>
                    <span className="ml-1">эсвэл сүүлүүлээрэй</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Excel файл (.xlsx, .xls, .csv)
                  </p>
                </div>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={loading || fileLoaded}
                />
              </label>
            </div>

            {file && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-900">
                  Сонгосон файл:{" "}
                  <span className="font-semibold">{file.name}</span>
                </p>
                <p className="text-xs text-blue-700 mt-1">
                  Хэмжээ: {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={!file || loading || fileLoaded}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition disabled:cursor-not-allowed"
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
                  Унших байна...
                </span>
              ) : fileLoaded ? (
                "Файл ачаалагдсан"
              ) : (
                "Excel файл унших"
              )}
            </button>
          </form>
        </div>

        {/* Column Mapping Section */}
        {fileLoaded && columns.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Баганы сонголт
            </h2>
            <form onSubmit={handleMapColumns} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Утасны дугаарын баганыг сонгоно уу
                  </label>
                  <select
                    value={phoneColumnIdx}
                    onChange={(e) =>
                      setPhoneColumnIdx(parseInt(e.target.value))
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {columns.map((col) => (
                      <option key={col.index} value={col.index}>
                        {col.header}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Зурвасын баганыг сонгоно уу
                  </label>
                  <select
                    value={messageColumnIdx}
                    onChange={(e) =>
                      setMessageColumnIdx(parseInt(e.target.value))
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {columns.map((col) => (
                      <option key={col.index} value={col.index}>
                        {col.header}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition disabled:cursor-not-allowed"
              >
                {loading ? "Бэлтгэж байна..." : "Баганыг сонгох"}
              </button>
            </form>
          </div>
        )}

        {/* SMS Preview */}
        {smsData.length > 0 && <SmsPreview data={smsData} />}

        {/* SMS Send Form */}
        {smsData.length > 0 && (
          <SmsForm
            data={smsData}
            onSend={handleSendSms}
            loading={sendingInProgress}
          />
        )}
      </div>
    </main>
  );
}

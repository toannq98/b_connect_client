"use client";

import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch"; // ✅ dùng Switch của shadcn

type ViewBy = "week" | "month" | "year";

const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const formatK = (value: number): string => {
  if (value >= 1000) {
    const num = value / 1000;
    return Number.isInteger(num) ? `${num}k` : `${num.toFixed()}k`;
  }
  return value.toString();
};

function generateMockData(year: number) {
  const weekRecruit = Array.from({ length: 7 }, (_, i) => {
    const posts = randInt(0, 3);
    const participants = posts * randInt(4, 10);
    const revenue = participants * 70000;
    return { day: `Th${i + 2}`, posts, revenue };
  });

  const weekJoin = Array.from({ length: 7 }, (_, i) => {
    const sessions = randInt(0, 2);
    const cost = sessions * randInt(30000, 70000);
    return { day: `Th${i + 2}`, sessions, cost };
  });

  const monthRecruit = Array.from({ length: 4 }, (_, i) => {
    const posts = randInt(2, 8);
    const participants = posts * randInt(10, 30);
    const revenue = participants * 70000;
    return { week: `Tuần ${i + 1}`, posts, revenue };
  });

  const monthJoin = Array.from({ length: 4 }, (_, i) => {
    const sessions = randInt(3, 10);
    const cost = sessions * randInt(50000, 100000);
    return { week: `Tuần ${i + 1}`, sessions, cost };
  });

  const yearRecruit = Array.from({ length: 12 }, (_, i) => {
    const posts = randInt(5, 15);
    const participants = posts * randInt(20, 50);
    const revenue = participants * 70000;
    return { month: `T${i + 1}`, posts, revenue };
  });

  const yearJoin = Array.from({ length: 12 }, (_, i) => {
    const sessions = randInt(5, 20);
    const cost = sessions * randInt(80000, 150000);
    return { month: `T${i + 1}`, sessions, cost };
  });

  return {
    weekRecruit,
    monthRecruit,
    yearRecruit,
    weekJoin,
    monthJoin,
    yearJoin,
  };
}

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="flex flex-col justify-center items-center bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-4 text-center transition hover:shadow-md">
      <span className="text-xs sm:text-sm text-gray-500">{title}</span>
      <span className="mt-1 text-[16px] sm:text-[18px] font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
}

export default function ProfileStatistics() {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const [viewBy, setViewBy] = useState<ViewBy>("year");
  const [year, setYear] = useState<number>(currentYear);
  const [showRevenue, setShowRevenue] = useState(true);
  const [showCost, setShowCost] = useState(true);

  const mock = useMemo(() => generateMockData(year), [year]);

  const recruitData =
    viewBy === "week"
      ? mock.weekRecruit
      : viewBy === "month"
      ? mock.monthRecruit
      : mock.yearRecruit;

  const joinData =
    viewBy === "week"
      ? mock.weekJoin
      : viewBy === "month"
      ? mock.monthJoin
      : mock.yearJoin;

  const recruitSummary = useMemo(() => {
    const totalPosts = recruitData.reduce((s, r) => s + (r.posts || 0), 0);
    const totalRevenue = recruitData.reduce((s, r) => s + (r.revenue || 0), 0);
    return { totalPosts, totalRevenue };
  }, [recruitData]);

  const joinSummary = useMemo(() => {
    const totalSessions = joinData.reduce((s, r) => s + (r.sessions || 0), 0);
    const totalCost = joinData.reduce((s, r) => s + (r.cost || 0), 0);
    return { totalSessions, totalCost };
  }, [joinData]);

  const xKey =
    viewBy === "week" ? "day" : viewBy === "month" ? "week" : "month";

  return (
    <div className="pb-10 px-[16px] max-w-6xl mx-auto space-y-10">
      {/* HEADER */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
          📊 Thống kê hoạt động
        </h2>

        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-full p-1 shadow-inner">
            {(["week", "month", "year"] as ViewBy[]).map((v) => (
              <button
                key={v}
                onClick={() => setViewBy(v)}
                className={`px-3 py-1.5 text-xs sm:text-sm rounded-full font-medium transition ${
                  viewBy === v
                    ? "bg-green-600 text-white shadow"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                {v === "week" ? "Tuần" : v === "month" ? "Tháng" : "Năm"}
              </button>
            ))}
          </div>

          <Select
            value={year.toString()}
            onValueChange={(v) => setYear(Number(v))}
          >
            <SelectTrigger className="w-[90px] sm:w-[100px] border-gray-300 text-xs sm:text-sm">
              <SelectValue placeholder="Chọn năm" />
            </SelectTrigger>
            <SelectContent className="border-main-border min-w-fit">
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      {/* 📣 TUYỂN GIAO LƯU */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-medium text-gray-800 flex items-center gap-1">
            📣 Tuyển giao lưu
          </h3>

          <div className="flex items-center gap-2 text-sm text-gray-700">
            <span>Hiện doanh thu</span>
            <Switch checked={showRevenue} onCheckedChange={setShowRevenue} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-2 sm:gap-4">
          <StatCard title="Bài tuyển" value={recruitSummary.totalPosts} />
          <StatCard
            title="Doanh thu"
            value={
              showRevenue
                ? `${formatK(recruitSummary.totalRevenue)} ₫`
                : "*****"
            }
          />
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-2 sm:p-4 shadow-sm">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={recruitData} barGap={6} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={xKey} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} />
              <Tooltip formatter={(v: any) => formatK(v)} />
              <Legend />
              <Bar
                dataKey="posts"
                fill="#3b82f6"
                name="Bài tuyển"
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
              {showRevenue && (
                <Bar
                  dataKey="revenue"
                  fill="#f59e0b"
                  name="Doanh thu (₫)"
                  radius={[4, 4, 0, 0]}
                  barSize={18}
                  yAxisId="right"
                />
              )}
              <YAxis
                yAxisId="right"
                orientation="right"
                tickFormatter={(v) => formatK(v)}
                hide
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 🏸 ĐI GIAO LƯU */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-medium text-gray-800 flex items-center gap-1">
            🏸 Đi giao lưu
          </h3>

          <div className="flex items-center gap-2 text-sm text-gray-700">
            <span>Hiện chi phí</span>
            <Switch checked={showCost} onCheckedChange={setShowCost} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-2 sm:gap-4">
          <StatCard title="Đã tham gia" value={joinSummary.totalSessions} />
          <StatCard
            title="Chi phí"
            value={showCost ? `${formatK(joinSummary.totalCost)} ₫` : "*****"}
          />
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-2 sm:p-4 shadow-sm">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={joinData} barGap={6} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={xKey} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} />
              <Tooltip formatter={(v: any) => formatK(v)} />
              <Legend />
              <Bar
                dataKey="sessions"
                fill="#16a34a"
                name="Đã tham gia"
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
              {showCost && (
                <Bar
                  dataKey="cost"
                  fill="#f97316"
                  name="Chi phí (₫)"
                  radius={[4, 4, 0, 0]}
                  barSize={18}
                  yAxisId="right"
                />
              )}
              <YAxis
                yAxisId="right"
                orientation="right"
                tickFormatter={(v) => formatK(v)}
                hide
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

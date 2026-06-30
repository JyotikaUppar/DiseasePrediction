import React, { useState } from "react";

const Calender = () => {
    const currentDate = new Date();

    const [selectedDate, setSelectedDate] = useState(currentDate);
    const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
    const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

    const getDaysInMonth = (month, year = selectedYear) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getWeekdayName = (index) => {
        return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][index];
    };

    const getMonthName = (month) => {
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
        }).format(new Date(2000, month, 1));
    };

    const handleDateClick = (date) => {
        setSelectedDate(date);
    };

    const handlePrevMonth = () => {
        setSelectedMonth((prev) => {
            if (prev === 0) {
                setSelectedYear((y) => y - 1);
                return 11;
            }
            return prev - 1;
        });
    };

    const handleNextMonth = () => {
        setSelectedMonth((prev) => {
            if (prev === 11) {
                setSelectedYear((y) => y + 1);
                return 0;
            }
            return prev + 1;
        });
    };

    const renderWeekdayHeaders = () => {
        return Array.from({ length: 7 }, (_, i) => (
            <div
                key={`day-${i}`}
                className="text-center w-full text-gray-500 text-xs font-semibold py-1 uppercase"
            >
                {getWeekdayName(i)}
            </div>
        ));
    };

    const months = Array.from({ length: 12 }, (_, i) => ({
        value: i,
        label: getMonthName(i),
    }));

    const renderCalendarDays = () => {
        const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
        const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1).getDay();
        const calendarDays = [];

        // Add empty slots for days before the first day of the month
        for (let i = 0; i < firstDayOfMonth; i++) {
            calendarDays.push(
                <div
                    key={`empty-${i}`}
                    className="w-full aspect-square"
                ></div>
            );
        }

        // Add cells for current month
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(selectedYear, selectedMonth, i);
            const isSelected = date.toDateString() === selectedDate.toDateString();
            const isCurrentDate = date.toDateString() === new Date().toDateString();

            const cellClass = `w-full aspect-square flex items-center justify-center rounded-lg cursor-pointer font-medium text-sm transition-all duration-200 ${
                isSelected
                    ? "bg-teal-600 text-white shadow-md hover:bg-teal-700"
                    : isCurrentDate
                    ? "bg-teal-50 border border-teal-600 text-teal-800 hover:bg-teal-100"
                    : "text-gray-700 hover:bg-gray-100"
            }`;

            calendarDays.push(
                <div
                    key={`date-${i}`}
                    className={cellClass}
                    onClick={() => handleDateClick(date)}
                >
                    {i}
                </div>
            );
        }

        return calendarDays;
    };

    return (
        <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-center mb-4 gap-2">
                <button
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                    aria-label="Previous month"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div className="flex gap-2">
                    <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(Number(e.target.value))}
                        className="bg-gray-50 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg p-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                    >
                        {months.map((m) => (
                            <option key={m.value} value={m.value}>
                                {m.label}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className="bg-gray-50 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg p-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                    >
                        {Array.from({ length: 50 }, (_, i) => {
                            const yr = currentDate.getFullYear() - i;
                            return (
                                <option key={yr} value={yr}>
                                    {yr}
                                </option>
                            );
                        })}
                    </select>
                </div>

                <button
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                    aria-label="Next month"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
                {renderWeekdayHeaders()}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {renderCalendarDays()}
            </div>
        </div>
    );
};

export default Calender;
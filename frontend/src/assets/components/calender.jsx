import React, { useState, useRef, useEffect } from "react";

const Calender = () => {
    const currentDate = new Date();

    const [selectedDate, setSelectedDate] = useState(currentDate);
    const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
    const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

    const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);

    const monthDropdownRef = useRef(null);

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

    const handleMonthChange = (month) => {
        setSelectedMonth(month);
        setIsMonthDropdownOpen(false);
    };

    const handleDateClick = (date) => {
        setSelectedDate(date);
    };

    const handleClickOutside = (event) => {
        if (
            monthDropdownRef.current &&
            !monthDropdownRef.current.contains(event.target)
        ) {
            setIsMonthDropdownOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
    }, []);

    const renderWeekdayHeaders = () => {
        return Array.from({ length: 7 }, (_, i) => (
            <div
                key={`day-${i}`}
                className="flex-1 text-center w-8 text-gray-700 text-sm font-medium"
            >
                {getWeekdayName(i)}
            </div>
        ));
    };

    const months = Array.from({ length: 12 }, (_, i) => ({
        value: i,
        label: getMonthName(i),
    }));

    const renderyesrDropdown = () => {
        const yearOptions = Array.from({ length: 50 }, (_, i) => {
            const year = currentDate.getFullYear() - i;

            return {
                value: year,
                label: year.toString(),
            };
        });

        return (
            <div className="absolute mt-2 py-1 w-24 max-h-44 overflow-auto bg-white border rounded shadow z-10">
                {yearOptions.map((option) => (
                    <div
                        key={option.value}
                        className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                        onClick={() => setSelectedYear(option.value)}
                    >
                        {option.label}
                    </div>
                ))}
            </div>
        );
    };

    const renderCalendarDays = () => {
        const daysInMonth = getDaysInMonth(
            selectedMonth,
            selectedYear
        );

        const firstDayOfMonth = new Date(
            selectedYear,
            selectedMonth,
            1
        ).getDay();

        const calendarDays = [];

        // Add empty slots for days before the first day of the month
        for (let i = 0; i < firstDayOfMonth; i++) {
            calendarDays.push(
                <div
                    key={`empty-${i}`}
                    className="flex-1 w-8 h-8"
                ></div>
            );
        }

        // add cells for current month
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(
                selectedYear,
                selectedMonth,
                i
            );

            const isSelected =
                date.toDateString() ===
                selectedDate.toDateString();

            const isCurrentDate =
                date.toDateString() ===
                new Date().toDateString();

            const cellClass = `flex-1 w-8 h-8 flex items-center justify-center rounded cursor-pointer ${
                isSelected
                    ? "bg-teal-500 text-white transition-all duration-300"
                    : isCurrentDate
                    ? "bg-sky-500 text-white"
                    : "text-gray-600"
            }`;

            calendarDays.push(
                <div
                    key={`date-${i}`}
                    className={cellClass}
                    onClick={() => handleDateClick(date)}
                >
                    <div className="flex items-center justify-center h-full w-full">
                        {i}
                    </div>
                </div>
            );
        }

        return calendarDays;
    };

    return (
        <div className="w-full rounded-lg flex overflow-scroll flex-col">
            <div className="rounded-s-lg flex gap-1 items-center mb-2">
                <div className="text-teal-500 font-bold text-xl">
                    {isMonthDropdownOpen && (
                        <div className="absolute mt-2 w-48 bg-white border rounded shadow z-10">
                            {months.map((option) => (
                                <div
                                    key={option.value}
                                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                                    onClick={() =>
                                        handleMonthChange(option.value)
                                    }
                                >
                                    {option.label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="text-2xl font-bold">
                    {renderyesrDropdown()}
                </div>
            </div>

            <div className="flex flex-col rounded-e-md justify-center">
                <div className="flex justify-center sm:mb-2">
                    <div className="grid-container mx-auto">
                        <div className="grid gap-1">
                            {renderWeekdayHeaders()}
                        </div>
                    </div>
                </div>

                <div className="grid-container mx-auto">
                    <div className="grid gap-1">
                        {renderCalendarDays()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calender;
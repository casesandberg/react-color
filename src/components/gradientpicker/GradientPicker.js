import React, { useState, useEffect } from "react";
import { ChromePicker } from "react-color";

export default function GradientPicker({ onChange }) {
    const [stops, setStops] = useState([
        { id: 1, color: "#ff0000", position: 0 },
        { id: 2, color: "#00ff00", position: 50 },
        { id: 3, color: "#0000ff", position: 100 },
    ]);
    const [selectedId, setSelectedId] = useState(stops[0].id);

    const gradientString = `linear-gradient(90deg, ${stops
        .map((stop) => `${stop.color} ${stop.position}%`)
        .join(", ")})`;

    useEffect(() => {
        if (onChange) onChange(gradientString);
    }, [stops]);

    // Renk değişimi handler
    const handleColorChange = (color) => {
        setStops((prev) =>
            prev.map((stop) =>
                stop.id === selectedId ? { ...stop, color: color.hex } : stop
            )
        );
    };

    return (
        <div>
            <div
                style={{
                    height: 40,
                    background: gradientString,
                    borderRadius: 8,
                    marginBottom: 10,
                    position: "relative",
                }}
            >
                {stops.map((stop) => (
                    <div
                        key={stop.id}
                        onClick={() => setSelectedId(stop.id)}
                        style={{
                            position: "absolute",
                            left: `${stop.position}%`,
                            top: "50%",
                            transform: "translate(-50%, -50%)",
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            backgroundColor: stop.color,
                            border: stop.id === selectedId ? "3px solid black" : "1px solid gray",
                            cursor: "pointer",
                        }}
                    />
                ))}
            </div>

            {selectedId && (
                <ChromePicker
                    color={(stops.find((stop) => stop.id === selectedId) || {}).color}
                    onChange={handleColorChange}
                />
            )}

            <p>Gradient CSS: {gradientString}</p>
        </div>
    );
}

import { useEffect, useRef, useState } from "react";
import { importLibrary, setOptions } from "@googlemaps/js-api-loader";

let loaderConfigured = false;

/**
 * Keeps the former react-select destination value shape:
 * { label: string, value: string }
 */
export default function PlaceAutocomplete({ value, onChange }) {
    const hostRef = useRef(null);
    const onChangeRef = useRef(onChange);
    const [resetKey, setResetKey] = useState(0);
    const [error, setError] = useState("");

    // CreateTrip passes an inline callback, whose identity changes on each render.
    // Keep the newest callback without recreating the Google widget.
    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
        let disposed = false;
        let detachListener = () => {};

        if (!apiKey) {
            setError("Destination search is unavailable: the Maps API key is not configured.");
            return undefined;
        }

        async function mountAutocomplete() {
            try {
                // The loader must be configured once, including under React Strict Mode.
                if (!loaderConfigured) {
                    setOptions({ key: apiKey, v: "weekly" });
                    loaderConfigured = true;
                }

                const { PlaceAutocompleteElement } = await importLibrary("places");
                if (disposed || !hostRef.current) return;

                const autocomplete = new PlaceAutocompleteElement({
                    placeholder: "Search for a destination...",
                });
                autocomplete.className = "trip-place-autocomplete";

                const onPlaceSelect = async ({ placePrediction }) => {
                    try {
                        const place = placePrediction.toPlace();
                        await place.fetchFields({ fields: ["displayName", "formattedAddress"] });
                        if (disposed) return;

                        const label = place.formattedAddress || place.displayName;
                        if (label) {
                            autocomplete.value = label;
                            onChangeRef.current({ label, value: place.id });
                        }
                    } catch {
                        setError("We couldn't load details for that destination. Please try again.");
                    }
                };

                autocomplete.addEventListener("gmp-select", onPlaceSelect);
                hostRef.current.replaceChildren(autocomplete);
                detachListener = () =>
                    autocomplete.removeEventListener("gmp-select", onPlaceSelect);
            } catch {
                if (!disposed) {
                    setError("Destination search is unavailable. Please try again later.");
                }
            }
        }

        void mountAutocomplete();

        return () => {
            disposed = true;
            detachListener();
        };
    }, [resetKey]);

    return (
        <div>
            <style>{`
                .trip-place-autocomplete {
                    display: block;
                    width: 100%;
                    min-height: 48px;
                    box-sizing: border-box;
                    background-color: #fff;
                    border: 1px solid #d1d5db;
                    border-radius: 6px;
                    color: #111827;
                    color-scheme: light;
                    font: inherit;
                    font-size: 1.125rem;
                    line-height: 1.5;
                    transition: border-color 150ms ease, box-shadow 150ms ease;
                }

                .trip-place-autocomplete:focus-within {
                    border-color: #6366f1;
                    box-shadow: 0 0 0 1px #6366f1;
                    outline: none;
                }

                .trip-place-autocomplete::part(input) {
                    padding: 0 1rem;
                }

                .trip-place-autocomplete::part(prediction-list) {
                    margin-top: 0.5rem;
                    overflow: hidden;
                    background: #fff;
                    border: 1px solid #e5e7eb;
                    border-radius: 0.5rem;
                    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1),
                        0 4px 6px -4px rgb(0 0 0 / 0.1);
                }

                .trip-place-autocomplete::part(prediction-item) {
                    padding: 0.75rem 1rem;
                }

                .trip-place-autocomplete::part(prediction-item-selected) {
                    background: #eef2ff;
                }
            `}</style>
            <div ref={hostRef} className="w-full min-h-12" />
            
            {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}
        </div>
    );
}

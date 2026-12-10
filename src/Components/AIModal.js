import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Gemini API key is missing. Check your .env file.");
}

const genAI = new GoogleGenAI({ apiKey });

const MODEL = "gemini-3.5-flash-lite";

// Expected response structure
const travelPlanSchema = {
  type: "OBJECT",
  properties: {
    hotelOptions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          hotelName: { type: "STRING" },
          hotelAddress: { type: "STRING" },
          price: { type: "STRING" },
          hotelImageUrl: { type: "STRING" },
          rating: { type: "NUMBER" }
        },
        required: [
          "hotelName",
          "hotelAddress",
          "price",
          "hotelImageUrl",
          "rating"
        ]
      }
    },
    itinerary: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          day: { type: "INTEGER" },
          bestTimeToVisit: { type: "STRING" },
          plan: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                placeName: { type: "STRING" },
                placeDetails: { type: "STRING" },
                placeImageUrl: { type: "STRING" },
                geoCoordinates: {
                  type: "OBJECT",
                  properties: {
                    latitude: { type: "NUMBER" },
                    longitude: { type: "NUMBER" }
                  },
                  required: ["latitude", "longitude"]
                },
                ticket: { type: "STRING" },
                pricing: { type: "STRING" },
                ratings: { type: "NUMBER" },
                timeToTravel: { type: "STRING" }
              },
              required: [
                "placeName",
                "placeDetails",
                "placeImageUrl",
                "geoCoordinates",
                "ticket",
                "pricing",
                "ratings",
                "timeToTravel"
              ]
            }
          }
        },
        required: ["day", "bestTimeToVisit", "plan"]
      }
    }
  },
  required: ["hotelOptions", "itinerary"]
};

// Generate travel plan
export const generateTravelPlan = async ({
  location,
  duration,
  budget = "Cheap",
  traveler = "Couple"
}) => {
  try {
    if (!location || !duration) {
      throw new Error("Location and duration are required.");
    }

    const prompt = `
      Generate a detailed travel plan with the following information:

      Destination: ${location}
      Duration: ${duration} days
      Budget: ${budget}
      Travellers: ${traveler}

      Requirements:

      1. HOTEL OPTIONS:
      - Suggest suitable hotels.
      - Include hotel name, complete address, approximate
        price per night, image URL and rating.
      - Consider the specified budget.

      2. DAILY ITINERARY:
      - Generate exactly ${duration} days.
      - Include multiple attractions for each day.
      - Arrange places geographically to minimize travel time.
      - Suggest the best time to visit each day.
      - Include place name, details, image URL, coordinates,
        ticket information, approximate pricing, rating
        and travel time.

      3. IMPORTANT:
      - Return realistic and geographically accurate information.
      - Do not invent exact hotel availability or live prices.
      - Use empty strings for unavailable image URLs.
      - Use approximate prices and clearly identify them.
      - Keep the itinerary within the selected budget.
      - Return only the requested JSON structure.
    `;

    const response = await genAI.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
        responseJsonSchema: travelPlanSchema
      }
    });

    const result = response.text;

    if (!result) {
      throw new Error("Gemini returned an empty response.");
    }

    const parsedResult = JSON.parse(result);

    // Basic response validation
    if (
      !Array.isArray(parsedResult.hotelOptions) ||
      !Array.isArray(parsedResult.itinerary)
    ) {
      throw new Error("Invalid travel plan structure returned by Gemini.");
    }

    return parsedResult;

  } catch (error) {
    console.error("Gemini Travel Plan Error:", error);

    throw new Error(
      error.message || "Failed to generate travel plan."
    );
  }
};

export default generateTravelPlan;

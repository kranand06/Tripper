
import axios from "axios";

const BASE_URL = "https://places.googleapis.com/v1/places:searchText";

const PHOTO_BASE_URL = "https://places.googleapis.com/v1";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const config = {
    headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": API_KEY,
        "X-Goog-FieldMask": "places.displayName,places.photos"
    }
};

// Search for a place
const GetPlaceDetails = async (data) => {
    if (!API_KEY) {
        throw new Error("Google Maps API key is missing.");
    }

    const response = await axios.post(
        BASE_URL,
        data,
        config
    );

    return response.data;
};

// Get photo reference
const GetPhotoData = async (query) => {
    const result = await GetPlaceDetails({
        textQuery: query
    });

    const photo = result?.places?.[0]?.photos?.[0];

    if (!photo?.name) {
        console.warn(`No photos found for: ${query}`);
        return null;
    }

    return photo;
};

// Get actual photo URL
const GetPhoto = async (query) => {
    try {
        const photo = await GetPhotoData(query);

        if (!photo) {
            return null;
        }

        const response = await axios.get(
            `${PHOTO_BASE_URL}/${photo.name}/media`,
            {
                params: {
                    maxHeightPx: 1000,
                    maxWidthPx: 1000,
                    skipHttpRedirect: true,
                    key: API_KEY
                }
            }
        );

        // Return the actual image URL
        return response.data.photoUri || null;

    } catch (error) {
        console.error(
            "Google Places Photo API Error:",
            error.response?.data || error.message
        );

        return null;
    }
};

export default GetPhoto;

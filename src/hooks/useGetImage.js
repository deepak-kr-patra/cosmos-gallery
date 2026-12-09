import { useEffect, useState } from 'react'
import toast from 'react-hot-toast';


const useGetImage = (date) => {

    const [loading, setLoading] = useState(false);
    const [imageData, setImageData] = useState([]);

    function convertDate(date) {
        return date.slice(2).replaceAll("-", "");
    }

    let urlDate = "";
    if (date) {
        urlDate = convertDate(date);
    } else {
        urlDate = new Date().toISOString().slice(2, 10).replaceAll("-", "");
    }

    const apiKey = import.meta.env.VITE_API_KEY

    useEffect(() => {
        const getImage = async () => {
            setLoading(true);
            try {
                const res = await fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${urlDate}/?api_key=${apiKey}`);

                const data = await res.json();
                if (data.error) {
                    throw new Error(data.error);
                }

                setImageData(data);

            } catch (error) {
                toast.error(error);
            } finally {
                setLoading(false);
            }
        }
        getImage();
    }, []);

    return { imageData, loading };
}

export default useGetImage
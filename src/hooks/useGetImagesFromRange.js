import { useEffect, useState } from 'react'
import toast from 'react-hot-toast';


const useGetImagesFromRange = (startDate, endDate) => {

    const [loading, setLoading] = useState(false);
    const [imagesData, setImagesData] = useState([]);

    function convertDate(date) {
        return date.slice(2).replaceAll("-", "");
    }

    let urlEndDate = "";
    if (endDate) {
        urlEndDate = `&date_to=${convertDate(endDate)}`;
    }

    startDate = convertDate(startDate);

    const apiKey = import.meta.env.VITE_API_KEY

    useEffect(() => {
        const getImagesFromRange = async () => {
            setLoading(true);
            try {
                // const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&start_date=${startDate}${urlEndDate}&thumbs=true`);
                const res = await fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/?date_from=${startDate}${urlEndDate}&api_key=${apiKey}`);

                const data = await res.json();
                if (data.error) {
                    throw new Error(data.error);
                }

                setImagesData(data.reverse());

            } catch (error) {
                toast.error(error);
            } finally {
                setLoading(false);
            }
        }
        getImagesFromRange();
    }, [])

    return { loading, imagesData };
}

export default useGetImagesFromRange
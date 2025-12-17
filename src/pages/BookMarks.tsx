import axios from 'axios';
import React from 'react'
import Feed from '../components/Feed';
import FeedSkeleton from '../components/FeedSkeleton';
// import HeaderInfo from '../components/HeaderInfo';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);


  React.useEffect(() => {
    const getBookemarks = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/users/bookmarks`,
          { withCredentials: true }
        );
        setBookmarks(response?.data?.bookmarks);
      } catch (error) {
        console.log(error);
      }
      setIsLoading(false);
    }
    getBookemarks();
  })


  return (
    <section>
      {/* <HeaderInfo text="Mes livres favoris" /> */}
      {isLoading 
      ? <FeedSkeleton /> 
      : bookmarks?.length < 1  
      ? <p className="center">Aucun favoris pour le moment !</p>
      : bookmarks?.map(bookmark => <Feed key={bookmark?._id} post={bookmark} />)
    }
    </section>
  )
}

export default Bookmarks
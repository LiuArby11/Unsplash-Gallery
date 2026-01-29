import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import TopPagination from './components/TopPage';
import Header from './data/Header';
import SearchPanel from './components/SearchPanel';
import ImageGrid from './gallery/ImageGrid';
import Pagination from './components/PageLayout';
import LoadingSkeleton from './components/Loading';
import ImageModal from './gallery/Overlay';
import Collections from './data/Collection';

const API_URL = 'https://api.unsplash.com/search/photos';
const PER_PAGE = 12;

function App() {
  const [query, setQuery] = useState('Neon');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const inputRef = useRef(null);

  const fetchImages = async (search = query, pageNum = page) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.get(API_URL, {
        params: { query: search, page: pageNum, per_page: PER_PAGE },
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_API_KEY}`,
        },
      });

      setImages(data.results);
      setTotal(data.total);
      setHasSearched(true);
    } catch {
      setError('Could not fetch images. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
    fetchImages();
  }, []);

  const openModal = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setSelectedImage(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0c2b] via-[#1b0346] to-[#0a031f] text-white px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <Header />

        <SearchPanel
          query={query}
          setQuery={setQuery}
          fetchImages={fetchImages}
          setPage={setPage}
          inputRef={inputRef}
        />

        {loading ? (
          <LoadingSkeleton perPage={PER_PAGE} />
        ) : (
          <>
            <TopPagination
              page={page}
              total={total}
              perPage={PER_PAGE}
              onPageChange={(p) => {
                setPage(p);
                fetchImages(query, p);
              }}
            />

            <ImageGrid
              images={images}
              query={query}
              hasSearched={hasSearched}
              onImageClick={openModal}
            />

            <Collections />
          </>
        )}

        {error && (
          <div className="p-6 rounded-2xl bg-red-500/20 border border-red-500 text-center">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        <Pagination
          page={page}
          total={total}
          perPage={PER_PAGE}
          onPrev={() => {
            setPage(page - 1);
            fetchImages(query, page - 1);
          }}
          onNext={() => {
            setPage(page + 1);
            fetchImages(query, page + 1);
          }}
        />

        <ImageModal
          isOpen={isModalOpen}
          image={selectedImage}
          onClose={closeModal}
        />
      </div>
    </div>
  );
}

export default App;

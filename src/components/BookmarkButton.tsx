import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';

interface BookmarkButtonProps {
  itemId: string | number;
  itemType: 'job' | 'profile';
  initialBookmarked?: boolean;
  onBookmarkChange?: (isBookmarked: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  itemId,
  itemType,
  initialBookmarked = false,
  onBookmarkChange,
  size = 'md',
  showText = false
}) => {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
  const [notification, setNotification] = useState<{message: string, isVisible: boolean}>({message: '', isVisible: false});

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };

  const handleToggleBookmark = () => {
    const newBookmarkState = !isBookmarked;
    setIsBookmarked(newBookmarkState);
    
    // Show notification
    setNotification({
      message: newBookmarkState ? 'Added to bookmarks' : 'Removed from bookmarks',
      isVisible: true
    });
    setTimeout(() => setNotification({message: '', isVisible: false}), 3000);
    
    // Call the callback if provided
    if (onBookmarkChange) {
      onBookmarkChange(newBookmarkState);
    }
    
    // In a real implementation, this would make an API call to save the bookmark state
    console.log(`${newBookmarkState ? 'Bookmarked' : 'Unbookmarked'} ${itemType} with ID: ${itemId}`);
  };

  return (
    <>
      <button
        onClick={handleToggleBookmark}
        className={`flex items-center ${showText ? 'px-4 py-2 border border-[#051024] rounded-lg' : 'p-2'} ${
          isBookmarked ? 'text-[#051024]' : 'text-gray-400 hover:text-gray-600'
        }`}
        title={isBookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
      >
        <Bookmark className={iconSizes[size]} fill={isBookmarked ? '#051024' : 'none'} />
        {showText && <span className="ml-2">{isBookmarked ? 'Saved' : 'Save'}</span>}
      </button>
      
      {notification.isVisible && (
        <div className="fixed bottom-6 right-6 bg-[#051024] text-white px-4 py-3 rounded-lg shadow-lg flex items-center animate-fade-in-up z-50">
          <Bookmark className="h-5 w-5 mr-2" />
          {notification.message}
        </div>
      )}
    </>
  );
};

export default BookmarkButton;
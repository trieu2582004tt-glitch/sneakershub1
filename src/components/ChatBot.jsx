export default function ChatBot() {
  const handleMessengerClick = () => {
    // Mở Messenger Facebook
    window.open('https://www.facebook.com/vtr258?locale=vi_VN', '_blank');
  };

  return (
    <>
      {/* Chat Button - Kết nối tới Facebook Messenger */}
      <button
        className="chatbot-button"
        onClick={handleMessengerClick}
        title="Chat với chúng tôi trên Facebook"
      >
        💬
      </button>
    </>
  );
}

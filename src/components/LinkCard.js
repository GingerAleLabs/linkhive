function LinkCard({ link }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden w-64 m-2">
      {link.thumbnail && (
        <img src={link.thumbnail} alt={link.title} className="w-full h-32 object-cover" />
      )}
      <div className="p-4">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-logoOrange hover:underline"
        >
          {link.title}
        </a>
        {link.notes && <p className="text-sm text-gray-500 mt-1">{link.notes}</p>}
      </div>
    </div>
  );
}

export default LinkCard
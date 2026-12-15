
interface PostImageBodyProps {
  imageUrl: string;
  alt: string;
}

export function PostImageBody({
  imageUrl,
  alt,
}: PostImageBodyProps) {
  return (
    <div className="post-image-body">
      <img src={imageUrl} alt={alt} />
    </div>
  );
}

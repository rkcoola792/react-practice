export default function CommentBox({ comment }) {
  return (
    <div className="ml-4 border-l">
      <div className="flex gap-2 p-2">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaAsJaTD22xdCgfrjTCJzLQmODiZ-tYaXisA&s"
          className="w-5 h-5 rounded"
        ></img>
        <div className="flex flex-col">
          <p className="text-xl">{comment.Name}</p>
          <p className="text-md">{comment.comment}</p>
        </div>
      </div>
      {comment?.replies?.length > 0 &&
        comment.replies.map((reply, index) => (
          <CommentBox comment={reply} key={index} />
        ))}
    </div>
  );
}

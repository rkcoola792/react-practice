import CommentBox from "./CommentBox";
const comments = [
  { Name: "rajeev", comment: "Wow looking stunninhg", },
  { Name: "Shubham", comment: "Great physique",  },
  { Name: "Akshy", comment: "Amazing",  },
  {
    Name: "Vanshika",
    comment: "Steroid",
    replies: [
      {
        Name: "Rajeev",
        comment: "No no ",
        replies: [
          {
            Name: "king",
            comment: "looks like on steroid",
            replies: [
              {
                Name: "viashw",
                comment: "no sir its natural",
                replies: [
                  {
                     Name: "viashw",
                comment: "no sir its natural",
                  }
                ],
              },
            ],
          },
        ],
      },
      {
        Name: "Kumar",
        comment: "Definately steroids ",
        replies: [],
      },
    ],
  },
];

export default function Comments() {
  return (
    <div>
      {comments.map((comment, index) => (
        <div>
          <CommentBox comment={comment} key={index}></CommentBox>
        </div>
      ))}
    </div>
  );
}

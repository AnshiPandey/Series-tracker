import React, { useState } from "react";

function Discussion(){
    const [comment,setComment] = useState([]);
    const [newComment, setNewComment] = useState("")
    const [deletedComm, setDeletedComm] = useState([]);

    const handleAddComment = () => {
        if(newComment.trim() !== "") {
            const newCmnt = {
                id: comment.length +1,
                text: newComment
            };
            setComment([...comment, newCmnt])
            setNewComment("");
        }
    };
    const handleDelComment = (id) => {
        const CmntToDel = comment.find((comment) => comment.id === id);
        if(CmntToDel) {
            setDeletedComm([...deletedComm, CmntToDel]);
        }

        const updatedCmnt = comment.filter((comment) => comment.id !== id)
        setComment(updatedCmnt)
    };

    return(
        <div className="commentContainer">
            <h2 className="commentHead">Mention your views</h2>
            <div className="inputCmnt">
                <textarea className="cmnt" rows={8} cols={35} placeholder="Write your point of view..."
                value={newComment} onChange={(e) => setNewComment(e.target.value)}>
                </textarea><br></br>
                <button className="addBtn" onClick={handleAddComment}>Add Comment</button>
            </div>

            <ul className="cmntList">
                {comment.map((comment) => (
                    <li key={comment.id} className="commentItem">
                        {comment.text}
                        <button onClick={() => handleDelComment(comment.id)} className="delBtn">Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Discussion;
import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SEND_MESSAGE_MUTATION = gql`
  mutation SendMessage($chatId: uuid!, $content: String!) {
    sendMessage(chatId: $chatId, content: $content) {
      success
      reply
    }
  }
`;

const MessageInput=({ chatId })=> {
  const [message, setMessage] = useState("");
  const [sendMessage, { loading }] = useMutation(SEND_MESSAGE_MUTATION);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      await sendMessage({
        variables: { chatId, content: message },
      });
      setMessage(""); // clear input after sending
    } catch (err) {
      console.error("Error sending message:", err.message);
    }
  };

  return (
    <form
      onSubmit={handleSend}
      className="flex items-center gap-2 p-3 border-t bg-white shadow"
    >
      <Input
        type="text"
        value={message}
        placeholder="Type your message..."
        onChange={(e) => setMessage(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send"}
      </Button>
    </form>
  );
}


export default MessageInput

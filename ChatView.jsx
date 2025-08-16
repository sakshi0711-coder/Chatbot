import React from "react";
import { useSubscription, gql } from "@apollo/client";
import { Card, CardContent } from "@/components/ui/card";

const MESSAGES_SUBSCRIPTION = gql`
  subscription Messages($chatId: uuid!) {
    messages(where: { chat_id: { _eq: $chatId } }, order_by: { created_at: asc }) {
      id
      sender
      content
      created_at
    }
  }
`;

const ChatView=({ chatId, userId }) =>{
  const { data, loading, error } = useSubscription(MESSAGES_SUBSCRIPTION, {
    variables: { chatId },
  });

  if (loading) return <p className="text-center text-gray-500">Loading messages...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <div className="flex flex-col gap-3 h-[70vh] overflow-y-auto p-4 bg-gray-50 rounded-2xl shadow">
      {data?.messages?.map((msg) => (
        <Card
          key={msg.id}
          className={`max-w-[70%] ${
            msg.sender === userId ? "ml-auto bg-blue-500 text-white" : "mr-auto bg-gray-200"
          }`}
        >
          <CardContent className="p-3">
            <p className="text-sm">{msg.content}</p>
            <span className="text-[10px] text-gray-600 block mt-1">
              {new Date(msg.created_at).toLocaleTimeString()}
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}




export default ChatView

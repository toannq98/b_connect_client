// cancel
export interface CancelFriendApiBody {
  receiverId: number;
}

export interface CancelFriendMutationPayload {
  receiverId: number;
  username: string;
}
//request
export interface RequestFriendApiBody {
  receiverId: number;
}

export interface RequestFriendMutationPayload {
  receiverId: number;
  username: string;
}

// accpect
export interface AcceptFriendApiBody {
  senderId: number;
}

// reject
export interface RejectFriendApiBody {
  senderId: number;
}

// list friend
export interface GetListFriendApiParams {
  page: number;
  limit: number;
}

// unfriend
export interface UnfriendApiBody {
  friendId: number;
}

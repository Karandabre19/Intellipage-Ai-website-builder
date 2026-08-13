export interface User {
  id: string;
  email: string;
  fullName: string;
  imageUrl?: string;
  name?: string;
  image?: string;
}

export type MessageRole = "system" | "user" | "assistant" | "tool";

export interface message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
}

export interface version {
  id: string;
  timestamp: string;
  code: string;
}

export interface project {
  id: string;
  name: string;
  initial_prompt: string;
  current_code: string;
  createdAt: Date;
  updatedAt: string;
  userID: string;
  user?: User;
  isPublished: boolean;
  versionID?: string;
  conversation: message[];
  versions: version[];
  current_version_index: string;
}

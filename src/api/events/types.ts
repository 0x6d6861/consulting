export type User = {
	name: string;
};

export type AvailableEvents = {
	// event key: payload type
	"hello:read": User;
	health: { datetime: Date };
	"auth:login": { username: string };
};

import bcrypt from "bcryptjs";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const USERS_FILE = path.join(process.cwd(), "data", "users.json");

export interface User {
	id: string;
	name: string;
	username: string;
	email: string;
	passwordHash: string;
	createdAt: string;
}

async function ensureDataDir() {
	const dataDir = path.join(process.cwd(), "data");
	try {
		await fs.access(dataDir);
	} catch {
		await fs.mkdir(dataDir, { recursive: true });
	}
}

async function readUsers(): Promise<User[]> {
	try {
		await ensureDataDir();
		const data = await fs.readFile(USERS_FILE, "utf-8");
		return JSON.parse(data);
	} catch {
		return [];
	}
}

async function writeUsers(users: User[]): Promise<void> {
	await ensureDataDir();
	await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

export async function createUser(
	name: string,
	username: string,
	email: string,
	password: string
): Promise<User> {
	const users = await readUsers();

	// Check if email or username already exists
	if (users.some((u) => u.email === email)) {
		throw new Error("Email already registered");
	}
	if (users.some((u) => u.username === username)) {
		throw new Error("Username already taken");
	}

	const passwordHash = await bcrypt.hash(password, 10);
	const user: User = {
		id: randomUUID(),
		name,
		username,
		email,
		passwordHash,
		createdAt: new Date().toISOString(),
	};

	users.push(user);
	await writeUsers(users);
	return user;
}

export async function getUserByEmail(email: string): Promise<User | null> {
	const users = await readUsers();
	return users.find((u) => u.email === email) || null;
}

export async function getUserByUsername(username: string): Promise<User | null> {
	const users = await readUsers();
	return users.find((u) => u.username === username) || null;
}

export async function verifyPassword(user: User, password: string): Promise<boolean> {
	return bcrypt.compare(password, user.passwordHash);
}


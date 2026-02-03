import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import {
  UserWidgetData,
  Widget,
  createDefaultWidgets,
  User,
} from '../interfaces';

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly storagePath = path.join(
    process.cwd(),
    'data',
    'widgets.json',
  );
  private readonly usersPath = path.join(process.cwd(), 'data', 'users.json');
  private cache = new Map<string, UserWidgetData>();
  private usersCache = new Map<string, User>();

  onModuleInit(): void {
    this.ensureFile(this.storagePath, () => this.saveToDisk({}));
    this.ensureFile(this.usersPath, () => this.saveUsersToDisk({}));
    this.loadFromDisk();
    this.loadUsersFromDisk();
  }

  private ensureFile(filePath: string, init: () => void): void {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(filePath)) init();
  }

  private loadFromDisk(): void {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(this.storagePath, 'utf-8'),
      ) as Record<string, UserWidgetData>;
      this.cache = new Map(Object.entries(parsed));
    } catch {
      this.cache.clear();
    }
  }

  private saveToDisk(data?: Record<string, UserWidgetData>): void {
    const toSave = data ?? Object.fromEntries(this.cache);
    const tmp = `${this.storagePath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(toSave, null, 2), 'utf-8');
    fs.renameSync(tmp, this.storagePath);
  }

  private loadUsersFromDisk(): void {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(this.usersPath, 'utf-8'),
      ) as Record<string, User>;
      this.usersCache = new Map(Object.entries(parsed));
    } catch {
      this.usersCache.clear();
    }
  }

  private saveUsersToDisk(data?: Record<string, User>): void {
    const toSave = data ?? Object.fromEntries(this.usersCache);
    const tmp = `${this.usersPath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(toSave, null, 2), 'utf-8');
    fs.renameSync(tmp, this.usersPath);
  }

  getUserWidgets(userId: string): UserWidgetData {
    if (!this.cache.has(userId)) {
      const data: UserWidgetData = {
        userId,
        widgets: createDefaultWidgets(),
        updatedAt: new Date().toISOString(),
      };
      this.cache.set(userId, data);
      this.saveToDisk();
    }
    return this.cache.get(userId)!;
  }

  updateUserWidgets(userId: string, widgets: Widget[]): UserWidgetData {
    const normalized = widgets
      .sort((a, b) => a.order - b.order)
      .map((w, i) => ({ ...w, order: i }));
    const data: UserWidgetData = {
      userId,
      widgets: normalized,
      updatedAt: new Date().toISOString(),
    };
    this.cache.set(userId, data);
    this.saveToDisk();
    return data;
  }

  clearAll(): void {
    this.cache.clear();
    this.saveToDisk({});
  }

  findUserByEmail(email: string): User | undefined {
    return [...this.usersCache.values()].find((u) => u.email === email);
  }

  saveUser(user: User): User {
    this.usersCache.set(user.id, user);
    this.saveUsersToDisk();
    return user;
  }

  removeUser(id: string): void {
    this.usersCache.delete(id);
    this.saveUsersToDisk();
  }
}

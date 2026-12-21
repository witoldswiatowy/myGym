import AsyncStorage from "@react-native-async-storage/async-storage";
import type { KeyValueStore } from "./key-value-store";

export const asyncStorageKeyValueStore: KeyValueStore = AsyncStorage;

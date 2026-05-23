import { client } from './generated/client.gen';
import * as SecureStore from 'expo-secure-store';

export async function configureGiteaClient(instanceUrl: string) {
  const token = await SecureStore.getItemAsync('gitea_token');

  client.setConfig({
    baseUrl: `${instanceUrl.replace(/\/$/, '')}/api/v1`,
    headers: token ? { Authorization: `token ${token}` } : {},
  });
}

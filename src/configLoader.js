export async function loadGameConfig() {
  const response = await fetch('/game_config.json');
  if (!response.ok) {
    throw new Error(`Failed to load game_config.json: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

/** Crate names tracked on crates.io */
export const CRATES = [
    'symbios-genetics', 'symbios', 'symbios-turtle-3d', 'symbios-robot', 'symbios-ground', 'symbios-tensor', 'symbios-shape', 'symbios-neat', 'symbios-texture', 'symbios-audio', 'symbios-avatar',
    'bevy_symbios', 'bevy_symbios_texture', 'bevy_symbios_ground', 'bevy_symbios_shape', 'bevy_symbios_multiuser', 'bevy_symbios_audio', 'bevy_symbios_avatar'
] as const;

/** GitHub repositories (org/repo format) */
export const GITHUB_REPOS = [
    'TheJanusStream/symbios-overlands',
    'TheJanusStream/symbios-robot-lab',
    'TheJanusStream/symbios-genetics',
    'TheJanusStream/symbios',
    'TheJanusStream/symbios-turtle-3d',
    'TheJanusStream/symbios-robot',
    'TheJanusStream/symbios-ground',
    'TheJanusStream/symbios-tensor',
    'TheJanusStream/symbios-shape',
    'TheJanusStream/symbios-neat',
    'TheJanusStream/symbios-texture',
    'TheJanusStream/symbios-audio',
    'TheJanusStream/symbios-avatar',
    'TheJanusStream/bevy_symbios',
    'TheJanusStream/bevy_symbios_texture',
    'TheJanusStream/bevy_symbios_ground',
    'TheJanusStream/bevy_symbios_shape',
    'TheJanusStream/bevy_symbios_multiuser',
    'TheJanusStream/bevy_symbios_audio',
    'TheJanusStream/bevy_symbios_avatar'
] as const;

/** Application-layer project names */
export const APP_NAMES = ['symbios-overlands', 'symbios-robot-lab'] as const;

/** Bevy-layer crate names */
export const BEVY_NAMES = ['bevy_symbios_texture', 'bevy_symbios', 'bevy_symbios_multiuser', 'bevy_symbios_ground', 'bevy_symbios_shape', 'bevy_symbios_audio', 'bevy_symbios_avatar'] as const;

/** Dependency topology derived from Cargo.toml analysis */
export const DEPENDENCY_MAP: Record<string, string[]> = {
    // Apps → Bevy + Agnostic layers
    'symbios-overlands': ['bevy_symbios_texture', "bevy_symbios_multiuser", "symbios-ground", "bevy_symbios_ground", "bevy_symbios", "symbios", "symbios-turtle-3d", "symbios-shape", "bevy_symbios_shape", "bevy_symbios_audio", 'symbios-tensor', 'bevy_symbios_avatar', 'symbios-avatar'],
    // The lab's web build; bevy_symbios serves only the desktop build's .lsys hot-loader
    'symbios-robot-lab': ['bevy_symbios_ground', 'symbios', 'symbios-robot', 'symbios-neat', 'symbios-genetics'],
    // Bevy → Agnostic layer
    'bevy_symbios': ['symbios', 'symbios-turtle-3d', 'bevy_symbios_texture'],
    'bevy_symbios_texture': ['symbios-texture', 'symbios-genetics'],
    'bevy_symbios_ground': ['symbios-ground'],
    'bevy_symbios_shape': ['symbios-shape', 'bevy_symbios_texture'],
    'bevy_symbios_audio': ['symbios-audio', 'symbios-genetics'],
    'bevy_symbios_avatar': ['symbios-avatar'],
    // Agnostic intra-layer
    'symbios-robot': ['symbios'],
    'symbios-shape': ['symbios-genetics'],
    'symbios-tensor': ['symbios-ground'],
    'symbios-neat': ['symbios-genetics'],
    'symbios-audio': ['symbios-genetics'],
    'symbios-texture': ['symbios-genetics'],
    'symbios-avatar': ['symbios-texture'],
};

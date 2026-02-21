declare module 'react-native-sound' {
  class Sound {
    static setCategory(category: string, mixWithOthers?: boolean): void
    static MAIN_BUNDLE: string
    static DOCUMENT: string
    static LIBRARY: string
    static CACHES: string

    constructor(
      filename: string,
      basePath: string,
      onError?: (error: Error | null) => void,
    )

    play(onEnd?: (success: boolean) => void): this
    stop(callback?: () => void): this
    setCurrentTime(seconds: number): this
    setVolume(value: number): this
    isLoaded(): boolean
    release(): void
  }

  export = Sound
}

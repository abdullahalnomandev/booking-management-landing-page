declare module "react-modal-video" {
  import type { Component } from "react";

  export type ModalVideoProps = {
    channel: "youtube" | "vimeo" | "custom" | string;
    isOpen: boolean;
    videoId: string;
    onClose: () => void;
    youtube?: Record<string, number | string>;
    vimeo?: Record<string, number | string>;
    allowFullScreen?: boolean;
    animationDuration?: number;
    classNames?: Record<string, string>;
  };

  export default class ModalVideo extends Component<ModalVideoProps> {}
}
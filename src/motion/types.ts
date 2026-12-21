/** Every motion module exports init(root) and returns a cleanup function. */
export type Cleanup = () => void;
export type MotionModule = (root: ParentNode) => Cleanup;

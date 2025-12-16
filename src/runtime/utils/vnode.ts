import {
  isVNode,
  type VNode,
  type VNodeChild,
  type VNodeNormalizedChildren
} from 'vue'

export type FlattenVNodes = Array<
  | Exclude<VNodeChild, Array<any>>
  | Exclude<VNodeNormalizedChildren, Array<any> | null | string>
>

export const flattedChildren = (
  children: FlattenVNodes | VNode | VNodeNormalizedChildren
): FlattenVNodes => {
  const vNodes = Array.isArray(children) ? children : [children]
  const result: FlattenVNodes = []

  vNodes.forEach((child) => {
    if (Array.isArray(child)) {
      result.push(...flattedChildren(child))
    } else if (isVNode(child) && child.component?.subTree) {
      result.push(child, ...flattedChildren(child.component.subTree))
    } else if (isVNode(child) && Array.isArray(child.children)) {
      result.push(...flattedChildren(child.children))
    } else if (
      isVNode(child)
      && child.shapeFlag === 2
    ) {
      // @ts-expect-error - VNode shapeFlag 2 is functional component, type is a function
      result.push(...flattedChildren(child.type()))
    } else {
      result.push(child)
    }
  })
  return result
}

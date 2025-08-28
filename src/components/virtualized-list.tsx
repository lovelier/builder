import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";

interface VirtualizedListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
}

export function VirtualizedList<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  overscan = 5,
  className = "",
}: VirtualizedListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // 计算可见范围
  const visibleRange = useMemo(() => {
    const startIndex = Math.max(
      0,
      Math.floor(scrollTop / itemHeight) - overscan
    );
    const endIndex = Math.min(
      items.length - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    );
    return { startIndex, endIndex };
  }, [scrollTop, containerHeight, itemHeight, items.length, overscan]);

  // 计算总高度和偏移量
  const totalHeight = items.length * itemHeight;
  const offsetY = visibleRange.startIndex * itemHeight;

  // 处理滚动事件
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  // 渲染可见项
  const visibleItems = useMemo(() => {
    const itemsToRender = [];
    for (let i = visibleRange.startIndex; i <= visibleRange.endIndex; i++) {
      if (i >= 0 && i < items.length) {
        itemsToRender.push(
          <div
            key={i}
            style={{
              position: "absolute",
              top: i * itemHeight,
              height: itemHeight,
              width: "100%",
            }}
          >
            {renderItem(items[i], i)}
          </div>
        );
      }
    }
    return itemsToRender;
  }, [items, visibleRange, itemHeight, renderItem]);

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        {visibleItems}
      </div>
    </div>
  );
}

// 优化的属性面板虚拟化组件
interface VirtualizedPropertyPanelProps {
  sections: Array<{
    id: string;
    title: string;
    items: Array<{
      id: string;
      component: React.ReactNode;
    }>;
  }>;
  containerHeight: number;
  sectionHeaderHeight?: number;
  itemHeight?: number;
  className?: string;
}

export function VirtualizedPropertyPanel({
  sections,
  containerHeight,
  sectionHeaderHeight = 48,
  itemHeight = 36,
  className = "",
}: VirtualizedPropertyPanelProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(sections.map((s) => s.id))
  );

  // 计算每个section的高度
  const sectionHeights = useMemo(() => {
    return sections.map((section) => {
      const isExpanded = expandedSections.has(section.id);
      const itemsHeight = isExpanded ? section.items.length * itemHeight : 0;
      return sectionHeaderHeight + itemsHeight;
    });
  }, [sections, expandedSections, sectionHeaderHeight, itemHeight]);

  // 计算总高度和每个section的偏移量
  const totalHeight = sectionHeights.reduce((sum, height) => sum + height, 0);
  const sectionOffsets = useMemo(() => {
    let offset = 0;
    return sectionHeights.map((height) => {
      const currentOffset = offset;
      offset += height;
      return currentOffset;
    });
  }, [sectionHeights]);

  // 切换section展开状态
  const toggleSection = useCallback((sectionId: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  }, []);

  // 渲染section header
  const renderSectionHeader = useCallback(
    (section: (typeof sections)[0], index: number) => {
      const isExpanded = expandedSections.has(section.id);
      const offset = sectionOffsets[index];

      return (
        <div
          key={`header-${section.id}`}
          className="flex items-center justify-between px-3 py-2 text-sm font-semibold border-b cursor-pointer hover:bg-gray-50"
          style={{
            position: "absolute",
            top: offset,
            height: sectionHeaderHeight,
            width: "100%",
            zIndex: 10,
          }}
          onClick={() => toggleSection(section.id)}
        >
          <span>{section.title}</span>
          <span
            className={`transform transition-transform ${isExpanded ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </div>
      );
    },
    [expandedSections, sectionOffsets, sectionHeaderHeight, toggleSection]
  );

  // 渲染section items
  const renderSectionItems = useCallback(
    (section: (typeof sections)[0], index: number) => {
      if (!expandedSections.has(section.id)) return null;

      const sectionOffset = sectionOffsets[index];
      const headerOffset = sectionOffset + sectionHeaderHeight;

      return section.items.map((item, itemIndex) => {
        const itemOffset = headerOffset + itemIndex * itemHeight;

        return (
          <div
            key={`item-${section.id}-${item.id}`}
            style={{
              position: "absolute",
              top: itemOffset,
              height: itemHeight,
              width: "100%",
            }}
          >
            {item.component}
          </div>
        );
      });
    },
    [expandedSections, sectionOffsets, sectionHeaderHeight, itemHeight]
  );

  return (
    <div
      className={`relative ${className}`}
      style={{ height: containerHeight }}
    >
      <div className="overflow-auto h-full">
        <div style={{ height: totalHeight, position: "relative" }}>
          {/* 渲染所有section headers */}
          {sections.map((section, index) =>
            renderSectionHeader(section, index)
          )}

          {/* 渲染展开的section items */}
          {sections.map((section, index) => renderSectionItems(section, index))}
        </div>
      </div>
    </div>
  );
}

// 懒加载组件包装器
interface LazyLoadProps {
  children: React.ReactNode;
  threshold?: number;
  fallback?: React.ReactNode;
}

export function LazyLoad({
  children,
  threshold = 0.1,
  fallback = <div className="h-8 bg-gray-100 animate-pulse" />,
}: LazyLoadProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  useEffect(() => {
    if (isVisible) {
      // 模拟加载延迟，实际使用时可以移除
      const timer = setTimeout(() => setIsLoaded(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!isVisible) {
    return <div ref={ref}>{fallback}</div>;
  }

  if (!isLoaded) {
    return <div ref={ref}>{fallback}</div>;
  }

  return <div ref={ref}>{children}</div>;
}

// 性能监控Hook
export function usePerformanceMonitor(componentName: string) {
  const renderCount = useRef(0);
  const lastRenderTime = useRef(performance.now());

  useEffect(() => {
    renderCount.current += 1;
    const now = performance.now();
    const timeSinceLastRender = now - lastRenderTime.current;

    if (process.env.NODE_ENV === "development") {
      console.log(
        `${componentName} rendered ${renderCount.current} times, time since last render: ${timeSinceLastRender.toFixed(2)}ms`
      );
    }

    lastRenderTime.current = now;
  });

  return {
    renderCount: renderCount.current,
    timeSinceLastRender: performance.now() - lastRenderTime.current,
  };
}

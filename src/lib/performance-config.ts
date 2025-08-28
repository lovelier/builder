// 性能优化配置
export const PERFORMANCE_CONFIG = {
  // 虚拟化配置
  virtualization: {
    // 默认的过度扫描数量（渲染超出可视区域的额外项目）
    defaultOverscan: 5,
    // 最小项目高度
    minItemHeight: 32,
    // 最大项目高度
    maxItemHeight: 200,
    // 容器高度阈值，超过此值启用虚拟化
    virtualizationThreshold: 1000,
  },

  // 懒加载配置
  lazyLoading: {
    // 懒加载阈值（IntersectionObserver 的 threshold）
    threshold: 0.1,
    // 懒加载延迟（毫秒）
    delay: 100,
    // 是否启用预加载
    enablePreload: true,
    // 预加载距离（像素）
    preloadDistance: 200,
  },

  // 缓存配置
  caching: {
    // 控制配置缓存时间（毫秒）
    controlsCacheTime: 5000,
    // 属性值缓存时间（毫秒）
    propsCacheTime: 1000,
    // 最大缓存项数
    maxCacheItems: 100,
    // 是否启用内存缓存
    enableMemoryCache: true,
  },

  // 防抖配置
  debounce: {
    // 输入防抖延迟（毫秒）
    inputDelay: 300,
    // 滚动防抖延迟（毫秒）
    scrollDelay: 16,
    // 调整大小防抖延迟（毫秒）
    resizeDelay: 100,
  },

  // 节流配置
  throttle: {
    // 滚动节流间隔（毫秒）
    scrollInterval: 16,
    // 调整大小节流间隔（毫秒）
    resizeInterval: 100,
    // 鼠标移动节流间隔（毫秒）
    mouseMoveInterval: 16,
  },

  // 渲染优化
  rendering: {
    // 是否启用 React.memo
    enableMemo: true,
    // 是否启用 useMemo
    enableUseMemo: true,
    // 是否启用 useCallback
    enableUseCallback: true,
    // 是否启用 React.lazy
    enableLazy: true,
    // 是否启用 Suspense
    enableSuspense: true,
  },

  // 状态管理优化
  stateManagement: {
    // 是否启用状态选择器优化
    enableSelectorOptimization: true,
    // 是否启用状态分片
    enableStateSlicing: true,
    // 状态更新批处理大小
    batchSize: 10,
    // 状态更新延迟（毫秒）
    updateDelay: 16,
  },

  // 监控配置
  monitoring: {
    // 是否启用性能监控
    enablePerformanceMonitoring: process.env.NODE_ENV === "development",
    // 性能监控采样率（0-1）
    samplingRate: 0.1,
    // 是否记录渲染时间
    logRenderTime: true,
    // 是否记录内存使用
    logMemoryUsage: false,
    // 性能警告阈值（毫秒）
    warningThreshold: 16,
    // 性能错误阈值（毫秒）
    errorThreshold: 100,
  },

  // 开发模式配置
  development: {
    // 是否启用严格模式
    enableStrictMode: true,
    // 是否启用 Profiler
    enableProfiler: true,
    // 是否启用 React DevTools
    enableDevTools: true,
    // 是否启用热重载
    enableHotReload: true,
  },
};

// 性能优化工具函数
export class PerformanceUtils {
  // 防抖函数
  static debounce<T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }

  // 节流函数
  static throttle<T extends (...args: any[]) => any>(
    func: T,
    interval: number
  ): (...args: Parameters<T>) => void {
    let lastCall = 0;
    return (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastCall >= interval) {
        lastCall = now;
        func(...args);
      }
    };
  }

  // 批量更新函数
  static batchUpdate<T>(
    updates: (() => void)[],
    batchSize: number = PERFORMANCE_CONFIG.stateManagement.batchSize
  ): void {
    for (let i = 0; i < updates.length; i += batchSize) {
      const batch = updates.slice(i, i + batchSize);
      batch.forEach((update) => update());
    }
  }

  // 性能测量函数
  static measure<T>(name: string, fn: () => T): T {
    if (!PERFORMANCE_CONFIG.monitoring.enablePerformanceMonitoring) {
      return fn();
    }

    const start = performance.now();
    try {
      return fn();
    } finally {
      const duration = performance.now() - start;

      if (PERFORMANCE_CONFIG.monitoring.logRenderTime) {
        console.log(`${name} took ${duration.toFixed(2)}ms`);
      }

      if (duration > PERFORMANCE_CONFIG.monitoring.errorThreshold) {
        console.error(
          `Performance error: ${name} took ${duration.toFixed(2)}ms`
        );
      } else if (duration > PERFORMANCE_CONFIG.monitoring.warningThreshold) {
        console.warn(
          `Performance warning: ${name} took ${duration.toFixed(2)}ms`
        );
      }
    }
  }

  // 内存使用监控
  static logMemoryUsage(label: string = "Memory Usage"): void {
    if (!PERFORMANCE_CONFIG.monitoring.logMemoryUsage) return;

    if ("memory" in performance) {
      const memory = (performance as any).memory;
      console.log(`${label}:`, {
        used: `${Math.round(memory.usedJSHeapSize / 1048576)} MB`,
        total: `${Math.round(memory.totalJSHeapSize / 1048576)} MB`,
        limit: `${Math.round(memory.jsHeapSizeLimit / 1048576)} MB`,
      });
    }
  }

  // 创建性能标记
  static mark(name: string): void {
    if (PERFORMANCE_CONFIG.monitoring.enablePerformanceMonitoring) {
      performance.mark(name);
    }
  }

  // 测量性能标记之间的时间
  static measureMarks(name: string, startMark: string, endMark: string): void {
    if (PERFORMANCE_CONFIG.monitoring.enablePerformanceMonitoring) {
      try {
        performance.measure(name, startMark, endMark);
        const measure = performance.getEntriesByName(name)[0];
        console.log(`${name}: ${measure.duration.toFixed(2)}ms`);
      } catch (error) {
        console.warn(`Failed to measure ${name}:`, error);
      }
    }
  }
}

// 缓存管理器
export class CacheManager<K, V> {
  private cache = new Map<K, V>();
  private timestamps = new Map<K, number>();
  private readonly maxItems: number;
  private readonly ttl: number;

  constructor(
    maxItems: number = PERFORMANCE_CONFIG.caching.maxCacheItems,
    ttl: number = PERFORMANCE_CONFIG.caching.controlsCacheTime
  ) {
    this.maxItems = maxItems;
    this.ttl = ttl;
  }

  set(key: K, value: V): void {
    // 清理过期项
    this.cleanup();

    // 如果缓存已满，删除最旧的项
    if (this.cache.size >= this.maxItems) {
      const oldestKey = this.timestamps.keys().next().value;
      if (oldestKey !== undefined) {
        this.delete(oldestKey);
      }
    }

    this.cache.set(key, value);
    this.timestamps.set(key, Date.now());
  }

  get(key: K): V | undefined {
    const timestamp = this.timestamps.get(key);
    if (!timestamp) return undefined;

    // 检查是否过期
    if (Date.now() - timestamp > this.ttl) {
      this.delete(key);
      return undefined;
    }

    return this.cache.get(key);
  }

  delete(key: K): boolean {
    this.timestamps.delete(key);
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
    this.timestamps.clear();
  }

  private cleanup(): void {
    const now = Date.now();
    for (const [key, timestamp] of this.timestamps.entries()) {
      if (now - timestamp > this.ttl) {
        this.delete(key);
      }
    }
  }

  get size(): number {
    return this.cache.size;
  }
}

// 导出默认配置
export default PERFORMANCE_CONFIG;

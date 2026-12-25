import java.io.*;
import java.util.*;

public class Main {
    // rangoli i: minutes t[i], judge at d[i], c[i] per bought minute, at most h[i]
    static long leastCost(int[] t, int[] d, int[] c, int[] h) {
        int n = t.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(d[a], d[b]));
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        long now = 0, cost = 0;
        for (int k = 0; k < n; k++) {
            int i = order[k];
            now += t[i];
            heap.add(new int[] {c[i], h[i]});  // viz: add
            while (now > d[i]) {
                if (heap.isEmpty()) return -1;
                int[] top = heap.poll();
                int cut = (int) Math.min(top[1], now - d[i]);
                now -= cut; cost += (long) cut * top[0];  // viz: buy
                if (top[1] > cut) heap.add(new int[] {top[0], top[1] - cut});
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], d = new int[n], c = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            c[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        System.out.println(leastCost(t, d, c, h));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

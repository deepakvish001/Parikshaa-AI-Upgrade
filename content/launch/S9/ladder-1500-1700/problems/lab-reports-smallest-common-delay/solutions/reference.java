import java.io.*;
import java.util.*;

public class Main {
    // each test is {d, p, q, c}
    static long smallestDelay(long[][] tests, long money) {
        Arrays.sort(tests, (a, b) -> Long.compare(a[0], b[0]));
        long low = 0, high = 0;
        for (long[] t : tests) high += t[1];
        while (low < high) {
            long mid = (low + high) / 2;
            boolean ok = fits(tests, money, mid);
            if (ok) high = mid;  // viz: try
            else low = mid + 1;
        }
        return low;
    }

    static boolean fits(long[][] tests, long money, long x) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        long time = 0, spent = 0;
        for (long[] t : tests) {
            time += t[1];
            heap.add(new long[] {t[3], t[1] - t[2]});
            while (time > t[0] + x) {
                if (heap.isEmpty()) return false;
                long[] top = heap.peek();
                long cut = Math.min(top[1], time - t[0] - x);
                time -= cut;
                spent += cut * top[0];
                top[1] -= cut;
                if (top[1] == 0) heap.poll();
            }
            if (spent > money) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long money = in.nextLong();
        long[][] tests = new long[n][4];
        for (long[] t : tests)
            for (int j = 0; j < 4; j++) t[j] = in.nextLong();
        System.out.println(smallestDelay(tests, money));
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

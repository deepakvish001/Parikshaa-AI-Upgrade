import java.io.*;
import java.util.*;

public class Main {
    static long leastWaiting(int[] v, int[] t) {
        PriorityQueue<long[]> places = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        for (int x : v) places.add(new long[] {x, x});
        Arrays.sort(t);
        long total = 0;
        for (int i = t.length - 1; i >= 0; i--) {
            long[] place = places.poll();
            total += place[0] * t[i];  // viz: order
            place[0] += place[1];
            places.add(place);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] v = new int[m], t = new int[n];
        for (int i = 0; i < m; i++) v[i] = in.nextInt();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(leastWaiting(v, t));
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

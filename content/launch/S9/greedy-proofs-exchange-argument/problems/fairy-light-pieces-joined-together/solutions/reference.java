import java.io.*;
import java.util.*;

public class Main {
    // pieces are ready at a[i]; a join takes 2..k pieces and d minutes
    static long earliestMinute(int k, int d, int[] a) {
        PriorityQueue<Long> heap = new PriorityQueue<>();
        for (int x : a) heap.add((long) x);
        int rest = (a.length - 1) % (k - 1);
        int take = rest > 0 ? rest + 1 : k;
        while (heap.size() > 1) {
            long last = 0;
            for (int i = 0; i < take; i++) last = heap.poll();  // viz: take
            heap.add(last + d);  // viz: join
            take = k;
        }
        return heap.peek();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(earliestMinute(k, d, a));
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

import java.io.*;
import java.util.*;

public class Main {
    static int goodStarts(int n, int[] a) {
        long[] total = new long[2 * n + 1];
        for (int i = 0; i < 2 * n; i++) total[i + 1] = total[i] + a[i % n];
        int[] low = new int[2 * n + 1], stack = new int[2 * n + 1], window = new int[2 * n + 1];
        Arrays.fill(low, Integer.MAX_VALUE);
        int size = 0, head = 0, tail = 0, good = 0;
        stack[size++] = 2 * n;
        for (int s = 2 * n - 1; s >= 0; s--) {
            int smallest = a[s % n];
            while (size > 0 && total[stack[size - 1]] >= total[s]) smallest = Math.min(smallest, low[stack[--size]]);
            low[s] = smallest;
            int fail = size == 0 ? 2 * n + 1 : stack[size - 1];
            stack[size++] = s;
            while (tail > head && total[window[tail - 1]] >= total[s + 1]) tail--;
            window[tail++] = s + 1;
            if (s < n) {
                while (window[head] > s + n) head++;
                long lowest = total[window[head]] - total[s];
                if (fail > s + n || lowest >= smallest) good++;  // viz: start
            }
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(goodStarts(n, a));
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

import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the code of athlete i from the front. Return the codes of the smallest line.
    static int[] smallestOrder(int n, int[] a) {
        int[] last = new int[20];
        Arrays.fill(last, -1);
        int[] waiting = new int[n];
        int[] head = new int[n];
        Arrays.fill(head, -1);
        int[] to = new int[20 * n];
        int[] nxt = new int[20 * n];
        int links = 0;
        for (int i = 0; i < n; i++) {
            for (int bit = 0; bit < 20; bit++) {
                if ((a[i] >> bit & 1) == 0) continue;
                int j = last[bit];
                if (j >= 0) {
                    to[links] = i;
                    nxt[links] = head[j];
                    head[j] = links++;
                    waiting[i]++;
                }
                last[bit] = i;
            }
        }
        PriorityQueue<Long> ready = new PriorityQueue<>();
        for (int i = 0; i < n; i++)
            if (waiting[i] == 0) ready.add((long) a[i] * n + i);
        int[] order = new int[n];
        int done = 0;
        while (!ready.isEmpty()) {
            int i = (int) (ready.poll() % n);
            order[done++] = a[i];  // viz: call
            for (int e = head[i]; e >= 0; e = nxt[e]) {
                int k = to[e];
                if (--waiting[k] == 0) ready.add((long) a[k] * n + k);
            }
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] order = smallestOrder(n, a);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < n; i++) text.append(order[i]).append(i + 1 < n ? ' ' : '\n');
        System.out.print(text);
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
